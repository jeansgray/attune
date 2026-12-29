import { z } from "zod";
import { Genders } from "./enums";

export const DNA_QUESTIONS = [
  { key: "curiosity", label: "Intellectual curiosity", question: "How central are learning and exploring ideas in your life?", low: "Occasional interest", high: "A daily priority", weight: 15 },
  { key: "directness", label: "Communication style", question: "How direct do you prefer conversations to be?", low: "Gentle and indirect", high: "Explicit and straightforward", weight: 16 },
  { key: "planning", label: "Planning style", question: "How much do you prefer making plans in advance?", low: "Go with the flow", high: "Concrete plans", weight: 12 },
  { key: "independence", label: "Independence", question: "How much independent time do you want in a relationship?", low: "Lots of shared time", high: "Lots of personal space", weight: 14 },
  { key: "conflict", label: "Conflict approach", question: "When a disagreement happens, how quickly do you want to discuss it?", low: "Time to reflect first", high: "Talk it through now", weight: 16 },
  { key: "socialEnergy", label: "Social lifestyle", question: "What does your ideal social week look like?", low: "Quiet and low-key", high: "Active and social", weight: 11 },
  { key: "ambition", label: "Personal growth", question: "How important is pursuing ambitious personal goals?", low: "Content with a steady pace", high: "Always building and growing", weight: 10 },
  { key: "adventure", label: "Novelty", question: "How often do you want to try new activities?", low: "Familiar favorites", high: "Frequent new experiences", weight: 6 },
] as const;
export type DnaKey = typeof DNA_QUESTIONS[number]["key"];
const rating = z.number().int().min(0).max(4).nullable();
export const DnaAnswersSchema = z.object({
  curiosity: rating, directness: rating, planning: rating, independence: rating,
  conflict: rating, socialEnergy: rating, ambition: rating, adventure: rating,
}).strict();
export type DnaAnswers = z.infer<typeof DnaAnswersSchema>;
export const DNA_GOALS = ["long_term", "casual_dating", "friendship", "exploring"] as const;
export const DNA_GOAL_LABELS = { long_term: "Long-term relationship", casual_dating: "Casual dating", friendship: "Friendship", exploring: "Exploring" } as const;
export const DnaPreferencesSchema = z.object({
  goal: z.enum(DNA_GOALS),
  genders: z.array(z.enum(Genders)).min(1).max(Genders.length),
  minAge: z.number().int().min(18).max(100),
  maxAge: z.number().int().min(18).max(100),
}).strict().refine(p => p.minAge <= p.maxAge, "Minimum age must not exceed maximum age");
export const DnaProfileSchema = z.object({
  answers: DnaAnswersSchema,
  preferences: DnaPreferencesSchema,
  source: z.enum(["chatgpt", "guided"]),
  consent: z.literal(true),
}).strict().refine(p => Object.values(p.answers).filter(v => v !== null).length >= 5, "Confirm at least five compatibility questions");
export type DnaProfileInput = z.infer<typeof DnaProfileSchema>;
export const EMPTY_DNA: DnaAnswers = { curiosity: null, directness: null, planning: null, independence: null, conflict: null, socialEnergy: null, ambition: null, adventure: null };

export const DNA_IMPORT_PROMPT = [
  "Create an Attune compatibility questionnaire draft based only on patterns you can actually observe from my own prior chats and current conversation.",
  "Return only a JSON object with exactly the following keys and integer values from 0 through 4, or null if the evidence is unclear.",
  ...DNA_QUESTIONS.map(q => q.key + ": 0 = " + q.low + "; 4 = " + q.high),
  "Do not include any chat excerpts, identifying information, work secrets, sensitive characteristics, health information, sexuality, diagnoses or facts about other people. Do not guess; use null when uncertain. This is a draft I will review and may change.",
  "Return raw JSON (no Markdown), with no additional keys.",
].join("\n");
