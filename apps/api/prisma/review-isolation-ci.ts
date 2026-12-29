// Disposable CI database only. Never run against production.
import assert from "node:assert/strict";
import { PrismaService } from "../src/prisma/prisma.service";
import { DiscoverService } from "../src/discover/discover.service";
import { ProfilesService } from "../src/profiles/profiles.service";
import { LikesService } from "../src/likes/likes.service";
import { MatchesService } from "../src/matches/matches.service";
import { SafetyService } from "../src/safety/safety.service";
import { BillingService } from "../src/billing/billing.service";
import { ConfigService } from "@nestjs/config";
const prisma=new PrismaService();
async function main(){
  if (!process.env.DATABASE_URL?.endsWith("@localhost:5432/review_ci")) throw new Error("Disposable CI DB only");
  const reviewer=await prisma.user.findUniqueOrThrow({where:{email:"ci-review@attune.company"},include:{profile:true,dna:true}});
  const example=await prisma.user.findFirstOrThrow({where:{reviewCohort:reviewer.reviewCohort,id:{not:reviewer.id},email:{endsWith:"-b@attune.invalid"}}});
  const ordinary=await prisma.user.create({data:{
    email:"ordinary@attune.invalid",passwordHash:"not-a-login",profile:{create:{displayName:"CI ordinary",birthYear:1990,gender:"man",city:"Tampa",onboardingComplete:true}},
    dna:{create:{answers:reviewer.dna!.answers as any,preferences:reviewer.dna!.preferences as any,source:"guided",consentedAt:new Date()}}
  }});
  const billing=new BillingService(prisma,new ConfigService());
  const discover=new DiscoverService(prisma,billing), profiles=new ProfilesService(prisma), likes=new LikesService(prisma,billing), matches=new MatchesService(prisma), safety=new SafetyService(prisma);
  const reviewerFeed=await discover.feed(reviewer.id);
  assert.ok(reviewerFeed.results.some(r=>r.userId===example.id),"Reviewer fixture visible");
  assert.ok(!reviewerFeed.results.some(r=>r.userId===ordinary.id),"Real user hidden from reviewer");
  assert.equal((await discover.feed(ordinary.id)).results.length,0);
  await profiles.getPublicProfile(reviewer.id,example.id);
  await assert.rejects(profiles.getPublicProfile(reviewer.id,ordinary.id));
  await assert.rejects(profiles.getPublicProfile(ordinary.id,reviewer.id));
  await assert.rejects(likes.like(reviewer.id,{toUserId:ordinary.id}));
  await assert.rejects(likes.like(ordinary.id,{toUserId:reviewer.id}));
  await assert.rejects(safety.block(reviewer.id,ordinary.id));
  await assert.rejects(safety.report(ordinary.id,reviewer.id,"CI cross-scope denial"));
  await assert.rejects(billing.createCheckoutSession(reviewer.id,reviewer.email,"monthly"));
  const reviewerMatches=await matches.list(reviewer.id);
  assert.equal(reviewerMatches.length,1);
  assert.equal((await matches.getMessages(reviewer.id,reviewerMatches[0].id)).messages.length,1);
  await assert.rejects(matches.getMessages(ordinary.id,reviewerMatches[0].id));
  await prisma.user.update({where:{id:reviewer.id},data:{reviewExpiresAt:new Date(0)}});
  await assert.rejects(discover.feed(reviewer.id));
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>prisma.$disconnect());
