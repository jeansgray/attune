import { PrismaClient } from "@prisma/client";
import { randomBytes, randomUUID } from "node:crypto";
import * as bcrypt from "bcryptjs";
import { DnaProfileSchema } from "@attune/shared";

const prisma = new PrismaClient();
async function main() {
  const email = process.env.ATTUNE_REVIEW_EMAIL?.trim().toLowerCase();
  const password = process.env.ATTUNE_REVIEW_PASSWORD;
  if (process.env.ATTUNE_REVIEW_PROVISION !== "ISOLATED_ONLY" || !email?.endsWith("@attune.company") || !password || password.length < 24 || Buffer.byteLength(password)>72) {
    throw new Error("Operator confirmation, owner-controlled email and unique 24–72 byte password required");
  }
  const reviewCohort = randomUUID();
  const reviewExpiresAt = new Date(Date.now()+14*86400000);
  const dna = DnaProfileSchema.parse({answers:{curiosity:3,directness:3,planning:3,independence:3,conflict:3,socialEnergy:2,ambition:3,adventure:3},preferences:{goal:"long_term",genders:["woman","man","nonbinary"],minAge:18,maxAge:75},source:"guided",consent:true});
  const hashes = await Promise.all([password,randomBytes(32).toString("hex"),randomBytes(32).toString("hex")].map(p=>bcrypt.hash(p,12)));
  await prisma.$transaction(async tx=>{
    if (await tx.user.findUnique({where:{email}})) throw new Error("Email already exists; refusing to alter an existing account");
    const items = [
      {email,displayName:"Reviewer (test)",gender:"woman"},
      {email:reviewCohort+"-a@attune.invalid",displayName:"Example A (test)",gender:"man"},
      {email:reviewCohort+"-b@attune.invalid",displayName:"Example B (test)",gender:"nonbinary"},
    ];
    const users = [];
    for (const [index,item] of items.entries()) {
      users.push(await tx.user.create({data:{
        email:item.email,passwordHash:hashes[index],reviewCohort,reviewExpiresAt,
        profile:{create:{displayName:item.displayName,gender:item.gender,birthYear:1990,city:"Tampa (test)",bio:"Synthetic reviewer fixture. Not a real member.",onboardingComplete:true,photoUrls:["https://attune.company/review-fixture.svg"],specialInterests:["Reading","Walking"]}},
        dna:{create:{answers:dna.answers,preferences:dna.preferences,source:dna.source,consentedAt:new Date()}},
        prompts:{create:{promptText:"A good conversation starts with…",answer:"This is an isolated test prompt.",sortOrder:0}}
      }}));
    }
    const [reviewer,exampleA,exampleB] = users;
    await tx.like.createMany({data:[{fromUserId:reviewer.id,toUserId:exampleA.id},{fromUserId:exampleA.id,toUserId:reviewer.id},{fromUserId:exampleB.id,toUserId:reviewer.id}]});
    const [userAId,userBId] = [reviewer.id,exampleA.id].sort();
    const match = await tx.match.create({data:{userAId,userBId}});
    await tx.message.create({data:{matchId:match.id,senderId:exampleA.id,body:"Synthetic test message for platform review only."}});
  });
  console.log("Isolated review cohort provisioned; expires "+reviewExpiresAt.toISOString()+". No password logged.");
}
main().catch(()=>{console.error("Provisioning failed; no existing account was modified.");process.exitCode=1;}).finally(()=>prisma.$disconnect());
