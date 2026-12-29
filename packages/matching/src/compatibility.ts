import { DNA_QUESTIONS, DnaAnswersSchema, DnaPreferencesSchema, type DnaAnswers, type DnaProfileInput } from "@attune/shared";

export type DnaPerson = { gender: string | null; birthYear: number | null; dna: { answers: unknown; preferences: unknown } };

export function scoreDna(a: DnaAnswers, b: DnaAnswers) {
  let weighted = 0, covered = 0;
  const dimensions: { label: string; score: number }[] = [];
  for (const q of DNA_QUESTIONS) {
    const x = a[q.key], y = b[q.key];
    if (x === null || y === null) continue;
    const similarity = 1 - Math.abs(x - y) / 4;
    weighted += q.weight * similarity;
    covered += q.weight;
    dimensions.push({ label: q.label, score: Math.round(similarity * 100) });
  }
  // Unanswered questions are not treated as agreement; too little overlap has no score.
  if (dimensions.length < 4) return null;
  const total = Math.round(100 * weighted / covered);
  return { total, coverage: covered, dimensions, reasons: dimensions.filter(d => d.score >= 75).sort((x,y)=>y.score-x.score).slice(0,3).map(d=>d.label), discuss: dimensions.filter(d => d.score <= 50).sort((x,y)=>x.score-y.score).slice(0,2).map(d=>d.label) };
}

function allows(p: DnaProfileInput["preferences"], other: DnaPerson, year: number) {
  if (other.birthYear == null || other.gender == null) return false;
  const age = year - other.birthYear;
  return age >= 18 && age >= p.minAge && age <= p.maxAge && p.genders.some(g=>g===other.gender);
}
export function mutuallyEligible(a: DnaPerson, b: DnaPerson, year = new Date().getUTCFullYear()) {
  const aPrefs = DnaPreferencesSchema.safeParse(a.dna.preferences);
  const bPrefs = DnaPreferencesSchema.safeParse(b.dna.preferences);
  if (!aPrefs.success || !bPrefs.success) return false;
  return aPrefs.data.goal === bPrefs.data.goal && allows(aPrefs.data, b, year) && allows(bPrefs.data, a, year);
}
export function compareDna(a: DnaPerson, b: DnaPerson) {
  if (!mutuallyEligible(a,b)) return null;
  const x = DnaAnswersSchema.safeParse(a.dna.answers), y = DnaAnswersSchema.safeParse(b.dna.answers);
  if (!x.success || !y.success) return null;
  return scoreDna(x.data,y.data);
}
