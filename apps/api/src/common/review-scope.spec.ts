import { test } from "node:test";
import assert from "node:assert/strict";
import type { PrismaService } from "../prisma/prisma.service";
import { activeReviewScope, reviewUserFilter, assertSameReviewScope, assertNotReviewAccount } from "./review-scope";
const later = new Date(Date.now()+60000);
const rows = [{id:"ordinary",reviewCohort:null,reviewExpiresAt:null},{id:"a",reviewCohort:"a",reviewExpiresAt:later},{id:"a2",reviewCohort:"a",reviewExpiresAt:later},{id:"b",reviewCohort:"b",reviewExpiresAt:later},{id:"expired",reviewCohort:"a",reviewExpiresAt:new Date(0)}];
const prisma = {user:{
  findUnique:async ({where}:any)=>rows.find(r=>r.id===where.id)??null,
  findFirst:async ({where}:any)=>rows.find(r=>r.id===where.id&&r.reviewCohort===where.reviewCohort&&(!where.reviewExpiresAt||(r.reviewExpiresAt&&r.reviewExpiresAt>where.reviewExpiresAt.gt)))??null
}} as unknown as PrismaService;
test("ordinary and reviewer cohorts are mutually isolated",async()=>{
 assert.deepEqual(reviewUserFilter(await activeReviewScope(prisma,"ordinary")),{reviewCohort:null});
 await assertSameReviewScope(prisma,"a","a2");
 for (const [viewer,target] of [["a","ordinary"],["ordinary","a"],["a","b"],["a","expired"]]) await assert.rejects(assertSameReviewScope(prisma,viewer,target));
});
test("expired or absent accounts cannot access protected operations",async()=>{
 await assert.rejects(activeReviewScope(prisma,"expired"));
 await assert.rejects(activeReviewScope(prisma,"missing"));
 await assert.rejects(assertNotReviewAccount(prisma,"a"));
 await assertNotReviewAccount(prisma,"ordinary");
});
