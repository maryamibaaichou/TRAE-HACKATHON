import type { ChatResult, ChatTarget, FactCard, L, Mood, PersonaId, PersonaPost } from "@/lib/types";

// Re-exported so the content modules and their consumers import from one place.
export type { ChatTarget, ChatResult, FactCard, L, Mood, PersonaId, PersonaPost };

/**
 * TIMEBRIDGE enrichment content — shared contracts.
 *
 * Everything here is additive: nothing in `lib/types.ts` changes.
 * All dialogue is a fictional interpretation. Entries in `SOURCED_FACTS`
 * carry supplied references and explicit qualifications from integration review.
 */

/** How solid the basis of a claim is. */
export type Basis = "primary" | "scholarly" | "traditional";

/** A real, checkable reference. Never invented. */
export interface Reference {
  /** Work title, in the language the work is normally cited in. */
  work: string;
  author?: string;
  /** Chapter, verse, page, article or catalogue number. */
  locator: string;
  url?: string;
}

export interface SourcedFact {
  id: string;
  title: L;
  body: L;
  year?: string;
  /** One line shown on the fact card. */
  sourceNote: L;
  /** Full reference for the teacher view / "verify this" panel. */
  source: Reference;
  basis: Basis;
}

/* ------------------------------------------------------------- scenarios */

export interface ScenarioStep {
  role: "user" | "persona";
  text: L;
  /** Short gloss for a classical line. */
  gloss?: L;
  mood?: Mood;
  /** Fact card to attach to this step. */
  factId?: string;
  /** Director's note for the demo script / lesson plan. */
  note?: L;
}

export interface Scenario {
  id: string;
  personaId: PersonaId;
  title: L;
  /** One-line setup for the demo script. */
  premise: L;
  /** The 21st-century thing the persona misreads. */
  modernThing: L;
  /** What the persona gets wrong, and why that is historically plausible. */
  misconception: L;
  /** What the learner walks away with. */
  takeaway: L;
  /** Suggested first message that opens this scenario. */
  opener: L;
  /** Further chips shown after the script ends. */
  followUps: [L, L, L];
  facts: string[];
  steps: ScenarioStep[];
  teach: { question: L; task: L };
}

/* ------------------------------------------------------ misunderstandings */

export interface Misunderstanding {
  id: string;
  target: ChatTarget;
  headline: L;
  modernConcept: L;
  /** What the persona thinks it means. */
  hears: L;
  /** The real practice that makes the confusion plausible. */
  groundedIn: L;
  /** Word-boundary safe. Chinese patterns use multi-character terms only. */
  trigger: { zh: RegExp; en: RegExp };
  mood: Mood;
  /** Persona reply (single persona). */
  reply?: L;
  gloss?: L;
  /** Group room: two or three voices. */
  groupLines?: { personaId: PersonaId; text: L }[];
  factId?: string;
  followUps: [L, L, L];
}

/* --------------------------------------------------------------- posts */

/** Drop-in replacement for `PersonaPost` — the fact is referenced, not inlined. */
export type SocialPost = Omit<PersonaPost, "fact"> & { factId: string };

/* --------------------------------------------------------- discoveries */

export interface Discovery {
  id: string;
  title: L;
  /** The question a student actually asks. */
  hook: L;
  /** 90–130 words. True story, no filler. */
  story: L;
  /** The single sentence that links the cultures or centuries. */
  bridge: L;
  facts: string[];
  personas: PersonaId[];
  teach: { question: L; task: L };
}

/* --------------------------------------------------------------- voices */

export interface VoiceCard {
  personaId: PersonaId;
  /** How they address the student. */
  address: L;
  /** Three things this voice always does. */
  always: L[];
  /** Three things this voice never does. */
  never: L[];
  /** English fragment appended to the live system prompt. */
  prompt: string;
}

/* ------------------------------------------------------------- adapters */

/** `SourcedFact` → the repository's `FactCard`. */
export function toFactCard(fact: SourcedFact): FactCard {
  return { id: fact.id, title: fact.title, body: fact.body, year: fact.year, sourceNote: sourceDescription(fact) };
}

/** Keep evidence type and the checkable reference visible in every card. */
export function sourceDescription(fact: SourcedFact): L {
  const basis: Record<Basis, L> = {
    primary: { zh: "文本／实物记载（不等于独立证实）", en: "Text / object evidence (not independent confirmation)" },
    scholarly: { zh: "现代研究／参考资料", en: "Modern research / reference work" },
    traditional: { zh: "传统说法／有争议", en: "Tradition / debated interpretation" },
  };
  const reference = [fact.source.author, fact.source.work, fact.source.locator].filter(Boolean).join(" · ");
  return {
    zh: `${basis[fact.basis].zh} · ${fact.sourceNote.zh} · ${reference}`,
    en: `${basis[fact.basis].en} · ${fact.sourceNote.en} · ${reference}`,
  };
}

/** `SourcedFact` → the localized card shape used by `ChatResult.contextCard`. */
export function toContextCard(fact: SourcedFact, lang: "zh" | "en"): NonNullable<ChatResult["contextCard"]> {
  return {
    title: fact.title[lang],
    body: fact.body[lang],
    year: fact.year,
    sourceNote: sourceDescription(fact)[lang],
  };
}

/** `SocialPost` → the repository's `PersonaPost`. */
export function toPersonaPost(post: SocialPost, fact: SourcedFact): PersonaPost {
  return { ...post, fact: toFactCard(fact) };
}


