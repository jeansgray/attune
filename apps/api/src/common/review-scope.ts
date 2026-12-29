import { ForbiddenException, NotFoundException, UnauthorizedException } from "@nestjs/common";
import type { Prisma } from "@prisma/client";
import type { PrismaService } from "../prisma/prisma.service";

export type ReviewScope = string | null;
export async function activeReviewScope(prisma: PrismaService, userId: string): Promise<ReviewScope> {
  const user = await prisma.user.findUnique({where:{id:userId},select:{reviewCohort:true,reviewExpiresAt:true}});
  if (!user || (user.reviewCohort && (!user.reviewExpiresAt || user.reviewExpiresAt <= new Date()))) {
    throw new UnauthorizedException("Account unavailable");
  }
  return user.reviewCohort;
}
export function reviewUserFilter(scope: ReviewScope): Prisma.UserWhereInput {
  return scope === null ? {reviewCohort:null} : {reviewCohort:scope,reviewExpiresAt:{gt:new Date()}};
}
export async function assertSameReviewScope(prisma: PrismaService, viewerId: string, targetId: string) {
  const scope = await activeReviewScope(prisma, viewerId);
  if (!await prisma.user.findFirst({where:{id:targetId,...reviewUserFilter(scope)},select:{id:true}})) {
    throw new NotFoundException("Account unavailable");
  }
}
export async function assertNotReviewAccount(prisma: PrismaService, userId: string) {
  if (await activeReviewScope(prisma,userId) !== null) throw new ForbiddenException("This operation is unavailable in isolated review mode.");
}
