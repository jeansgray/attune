import { activeReviewScope, reviewUserFilter, assertSameReviewScope } from "../common/review-scope";
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import type { LikeSchema } from "@attune/shared";
import { compareDna } from "@attune/matching";
import type { z } from "zod";
import { BillingService } from "../billing/billing.service";
import { PrismaService } from "../prisma/prisma.service";

type LikeInput = z.infer<typeof LikeSchema>;

@Injectable()
export class LikesService {
  constructor(
    private prisma: PrismaService,
    private billing: BillingService,
  ) {}

  async like(fromUserId: string, input: LikeInput) {
    if (fromUserId === input.toUserId) {
      throw new ConflictException("Cannot like yourself");
    }

    await assertSameReviewScope(this.prisma, fromUserId, input.toUserId);
    await this.billing.assertCanLike(fromUserId);

    const [sender, target, block] = await Promise.all([
      this.prisma.user.findUnique({ where: { id: fromUserId }, include: { profile: true, dna: true } }),
      this.prisma.user.findUnique({ where: { id: input.toUserId }, include: { profile: true, dna: true } }),
      this.prisma.block.findFirst({where: {OR: [{blockerId: fromUserId, blockedId: input.toUserId}, {blockerId: input.toUserId, blockedId: fromUserId}]}}),
    ]);
    if (block || !sender?.profile?.onboardingComplete || !target?.profile?.onboardingComplete || !sender.dna || !target.dna) throw new NotFoundException("Introduction unavailable");
    const score = compareDna({gender:sender.profile.gender,birthYear:sender.profile.birthYear,dna:sender.dna},{gender:target.profile.gender,birthYear:target.profile.birthYear,dna:target.dna});
    if (!score || score.total < 50) throw new NotFoundException("Introduction unavailable");
    if (input.promptId && !(await this.prisma.prompt.findFirst({ where: {id: input.promptId, userId: target.id} }))) throw new NotFoundException("Prompt unavailable");

    const existing = await this.prisma.like.findUnique({
      where: {
        fromUserId_toUserId: { fromUserId, toUserId: input.toUserId },
      },
    });
    if (existing) throw new ConflictException("Already liked");

    const like = await this.prisma.like.create({
      data: {
        fromUserId,
        toUserId: input.toUserId,
        promptId: input.promptId,
        comment: input.comment,
      },
    });

    const reciprocal = await this.prisma.like.findUnique({
      where: {
        fromUserId_toUserId: {
          fromUserId: input.toUserId,
          toUserId: fromUserId,
        },
      },
    });

    let match = null;
    if (reciprocal) {
      const [userAId, userBId] =
        fromUserId < input.toUserId
          ? [fromUserId, input.toUserId]
          : [input.toUserId, fromUserId];
      match = await this.prisma.match.upsert({
        where: { userAId_userBId: { userAId, userBId } },
        create: { userAId, userBId },
        update: {},
      });
    }

    const entitlement = await this.billing.getEntitlement(fromUserId);
    return { like, matched: Boolean(match), match, entitlement };
  }

  private async eligibleIncoming(userId: string) {
    const scope = await activeReviewScope(this.prisma,userId);
    const viewer = await this.prisma.user.findUnique({where:{id:userId},include:{profile:true,dna:true}});
    if (!viewer?.profile?.onboardingComplete || !viewer.dna) return [];
    const [blocks, sent, received] = await Promise.all([
      this.prisma.block.findMany({where:{OR:[{blockerId:userId},{blockedId:userId}]}}),
      this.prisma.like.findMany({where:{fromUserId:userId},select:{toUserId:true}}),
      this.prisma.like.findMany({where:{toUserId:userId,fromUser:{is:reviewUserFilter(scope)}},include:{
        fromUser:{select:{id:true,profile:true,dna:true}},prompt:true
      },orderBy:{createdAt:"desc"}}),
    ]);
    const excluded = new Set([...blocks.map(b=>b.blockerId===userId?b.blockedId:b.blockerId),...sent.map(l=>l.toUserId)]);
    return received.flatMap(({fromUser,...like})=>{
      if (excluded.has(fromUser.id)||!fromUser.profile?.onboardingComplete||!fromUser.dna) return [];
      const score=compareDna({gender:viewer.profile!.gender,birthYear:viewer.profile!.birthYear,dna:viewer.dna!},{gender:fromUser.profile.gender,birthYear:fromUser.profile.birthYear,dna:fromUser.dna});
      if (!score || score.total<50) return [];
      const {displayName,bio,city,photoUrls,birthYear}=fromUser.profile;
      return [{...like,fromUser:{id:fromUser.id,profile:{displayName,bio,city,photoUrls,birthYear}}}];
    });
  }

  async incoming(userId: string) {
    await this.billing.assertCanSeeWhoLikedYou(userId);
    return this.eligibleIncoming(userId);
  }

  /** Only eligible, unblocked, unmatched introductions count in the preview. */
  async incomingPreview(userId: string) {
    const entitlement = await this.billing.getEntitlement(userId);
    const likes = await this.eligibleIncoming(userId);
    if (entitlement.isPlus) return { locked:false,count:likes.length,likes };
    return { locked:true,count:likes.length,likes:[],message:"Upgrade to Attune Plus to see who requested an introduction." };
  }
}
