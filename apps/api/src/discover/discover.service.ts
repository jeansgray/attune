import { activeReviewScope, reviewUserFilter } from "../common/review-scope";
import { BadRequestException, Injectable } from "@nestjs/common";
import { compareDna } from "@attune/matching";
import type { RelationshipIntent } from "@attune/shared";
import { BillingService } from "../billing/billing.service";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class DiscoverService {
  constructor(private prisma: PrismaService, private billing: BillingService) {}

  async feed(viewerId: string, _intentFilter?: RelationshipIntent[]) {
    const scope = await activeReviewScope(this.prisma, viewerId);
    const viewer = await this.prisma.user.findUnique({ where: {id: viewerId}, include: {profile: true, dna: true} });
    if (!viewer?.profile?.onboardingComplete || !viewer.dna) throw new BadRequestException("Complete and approve your Compatibility DNA first");
    const [entitlement, blocks, liked, others] = await Promise.all([
      this.billing.getEntitlement(viewerId),
      this.prisma.block.findMany({where:{OR:[{blockerId:viewerId},{blockedId:viewerId}]}}),
      this.prisma.like.findMany({where:{fromUserId:viewerId},select:{toUserId:true}}),
      this.prisma.user.findMany({where:{...reviewUserFilter(scope),id:{not:viewerId},profile:{is:{onboardingComplete:true}},dna:{isNot:null}},
        select:{id:true,profile:true,dna:true,prompts:{orderBy:{sortOrder:"asc"},take:5}}})
    ]);
    const excluded = new Set([...blocks.map(b=>b.blockerId===viewerId?b.blockedId:b.blockerId), ...liked.map(l=>l.toUserId)]);
    const viewerDna = {gender:viewer.profile.gender,birthYear:viewer.profile.birthYear,dna:viewer.dna};
    const results = others.flatMap(u=>{
      if(excluded.has(u.id)||!u.profile||!u.dna) return [];
      const score=compareDna(viewerDna,{gender:u.profile.gender,birthYear:u.profile.birthYear,dna:u.dna});
      if(!score||score.total<50) return [];
      const {displayName,bio,city,specialInterests,photoUrls,birthYear}=u.profile;
      // Only display fields and aggregate compatibility; never expose private answers, preferences, health tags, or contact information.
      return [{userId:u.id,score:{...score,vectorSimilarity:score.total,interestBonus:0},profile:{displayName,bio,city,specialInterests,photoUrls,birthYear,neurotypeTags:[],socialBattery:"private"},prompts:u.prompts.map(({id,promptText,answer,mediaType,mediaUrl})=>({id,promptText,answer,mediaType,mediaUrl})),priority:false,needs:null}];
    }).sort((a,b)=>b.score.total-a.score.total||b.score.coverage-a.score.coverage).slice(0,10);
    return {entitlement,results};
  }
}
