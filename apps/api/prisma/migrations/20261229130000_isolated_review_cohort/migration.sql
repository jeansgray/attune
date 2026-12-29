ALTER TABLE "User" ADD COLUMN "reviewCohort" TEXT, ADD COLUMN "reviewExpiresAt" TIMESTAMP(3);
CREATE INDEX "User_reviewCohort_idx" ON "User"("reviewCohort");
