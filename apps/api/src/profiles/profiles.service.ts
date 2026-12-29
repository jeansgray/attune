import { activeReviewScope, assertSameReviewScope } from "../common/review-scope";
import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import {
  MAX_PROMPTS,
  type DnaProfileInput,
  type NeedsProfile as NeedsInput,
  type UpdateProfileInput,
} from "@attune/shared";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ProfilesService {
  constructor(private prisma: PrismaService) {}

  async getDna(userId: string) {
    const [dna, profile] = await Promise.all([
      this.prisma.compatibilityProfile.findUnique({ where: { userId } }),
      this.prisma.profile.findUnique({ where: { userId }, select: { gender: true, birthYear: true, city: true, onboardingComplete: true } }),
    ]);
    return { dna, profile };
  }

  async saveDna(userId: string, input: DnaProfileInput) {
    const { answers, preferences, source } = input;
    const profile = await this.prisma.profile.findUnique({where: {userId}});
    if (!profile?.onboardingComplete || !profile.gender || !profile.city?.trim() || !profile.photoUrls.some(u=>!u.includes("dicebear.com"))) {
      throw new BadRequestException("Complete your basic profile, including photo, gender and city, first.");
    }
    const data = { answers, preferences, source, consentedAt: new Date() };
    return this.prisma.compatibilityProfile.upsert({ where: {userId}, create: { userId, ...data }, update: data });
  }

  async deleteDna(userId: string) {
    await this.prisma.compatibilityProfile.deleteMany({ where: {userId} });
    return { deleted: true };
  }

  async updateProfile(userId: string, input: UpdateProfileInput) {
    if (await activeReviewScope(this.prisma,userId) !== null && input.photoUrls?.some(url=>url!=="https://attune.company/review-fixture.svg")) throw new BadRequestException("Only designated test media is permitted in review mode");
    return this.prisma.profile.update({
      where: { userId },
      data: input,
    });
  }

  async upsertNeeds(userId: string, input: NeedsInput) {
    return this.prisma.needsProfile.upsert({
      where: { userId },
      create: { userId, ...input },
      update: { ...input },
    });
  }

  async upsertPrompt(
    userId: string,
    input: {
      promptText: string;
      answer?: string;
      mediaType?: string;
      mediaUrl?: string | null;
      sortOrder: number;
    },
    promptId?: string,
  ) {
    if (await activeReviewScope(this.prisma,userId) !== null && input.mediaUrl) throw new BadRequestException("Only text prompts are permitted in review mode");
    const data = {
      promptText: input.promptText,
      answer: input.answer ?? "",
      mediaType: input.mediaType ?? "text",
      mediaUrl: input.mediaUrl ?? null,
      sortOrder: input.sortOrder,
    };
    if (promptId) {
      const existing = await this.prisma.prompt.findFirst({
        where: { id: promptId, userId },
      });
      if (!existing) throw new NotFoundException("Prompt not found");
      return this.prisma.prompt.update({
        where: { id: promptId },
        data,
      });
    }
    const count = await this.prisma.prompt.count({ where: { userId } });
    if (count >= MAX_PROMPTS) {
      throw new BadRequestException(`You can add up to ${MAX_PROMPTS} prompts`);
    }
    return this.prisma.prompt.create({
      data: { userId, ...data },
    });
  }

  async deletePrompt(userId: string, promptId: string) {
    const prompt = await this.prisma.prompt.findFirst({ where: { id: promptId, userId } });
    if (!prompt) throw new NotFoundException("Prompt not found");
    await this.prisma.prompt.delete({ where: { id: promptId } });
    return { ok: true };
  }

  async getPublicProfile(viewerId: string, userId: string) {
    await assertSameReviewScope(this.prisma, viewerId, userId);
    const blocked = await this.prisma.block.findFirst({
      where: {
        OR: [
          { blockerId: viewerId, blockedId: userId },
          { blockerId: userId, blockedId: viewerId },
        ],
      },
    });
    if (blocked) throw new NotFoundException("Profile not found");

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        needs: true,
        prompts: { orderBy: { sortOrder: "asc" } },
      },
    });
    if (!user?.profile) throw new NotFoundException("Profile not found");

    return {
      id: user.id,
      profile: user.profile,
      // Private compatibility and needs data are never returned to other users.
      needs: null,
      prompts: user.prompts,
    };
  }
}
