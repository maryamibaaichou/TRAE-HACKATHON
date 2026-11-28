/**
 * TIMEBRIDGE · 时空知己 — shared contracts (LOCKED)
 *
 * Owned by: Developer 1 (AI & content).
 * Every module imports from here; do not change a field without telling the team.
 * All historical dialogue is a fictional interpretation — never present it as a source.
 */

export type Lang = "zh" | "en";

export type ScreenId = "discover" | "connect" | "create";

/** Bilingual string. Every user-facing historical string must carry both languages. */
export interface L {
  zh: string;
  en: string;
}

export type PersonaId =
  | "confucius"
  | "napoleon"
  | "dufu"
  | "ibnbattuta"
  | "ada"
  | "artisan";

/** A conversation can target one persona or the cross-century group room. */
export type ChatTarget = PersonaId | "group";

export type Mood =
  | "warm"
  | "amused"
  | "curious"
  | "stern"
  | "inspired"
  | "confused"
  | "melancholy";

/** A historical context card. `sourceNote` is a description, never a fabricated citation. */
export interface FactCard {
  id: string;
  title: L;
  body: L;
  year?: string;
  /** e.g. "据《论语·述而》大意" / "Paraphrase of the Analects, Book 7" */
  sourceNote?: L;
}

export interface PostComment {
  authorId: PersonaId;
  body: L;
}

export interface PersonaPost {
  id: string;
  personaId: PersonaId;
  time: L;
  body: L;
  /** Optional scene line rendered as an editorial caption above the fact card. */
  scene?: L;
  fact: FactCard;
  likes: number;
  comments: PostComment[];
}

/** Text-track creative challenge (Confucius, Napoleon, Du Fu, Ibn Battuta). */
export interface CreativeChallenge {
  id: string;
  title: L;
  genre: L;
  brief: L;
  prompt: L;
  constraints: L[];
  starter: L;
  example: L;
}

export type PersonaTrack = "text" | "weaving";

export interface Persona {
  id: PersonaId;
  name: L;
  latin: string;
  title: L;
  era: L;
  origin: L;
  bio: L;
  traits: L[];
  /** First message shown when a DM is opened. */
  greeting: L;
  /** Suggested opening lines for the user. */
  starters: L[];
  accent: string;
  portrait: string;
  /** One-character seal, used in the engraving badge. */
  seal: string;
  /** English prompt fragment describing voice, used by the shared AI engine. */
  systemVoice: string;
  facts: FactCard[];
  posts: PersonaPost[];
  track: PersonaTrack;
  challenge?: CreativeChallenge;
  /** How this persona frames the weaving studio, if on the weaving track. */
  weavingFraming?: L;
}

/* ------------------------------------------------------------------ chat */

export interface ChatTurnInput {
  role: "user" | "persona";
  personaId?: PersonaId;
  text: string;
}

export interface ChatRequest {
  target: ChatTarget;
  history: ChatTurnInput[];
  lang: Lang;
  /** Short user facts carried across sessions, e.g. "Name: Lin". */
  memory?: string[];
}

export interface ChatResult {
  speakerId: PersonaId | "group";
  reply: string;
  /** Optional gloss of a classical line or metaphor. */
  translation?: string;
  mood: Mood;
  contextCard?: {
    title: string;
    body: string;
    year?: string;
    sourceNote?: string;
  };
  followUps: string[];
  source: "live" | "scripted";
  engine?: string;
}

/** Optional second speaker, used by the group room for a two-voice beat. */
export interface ChatExtraTurn {
  personaId: PersonaId;
  text: string;
}

/* ---------------------------------------------------------------- studio */

export interface StudioRequest {
  personaId: PersonaId;
  lang: Lang;
  draft: string;
  /** Optional extra steer from the user. */
  note?: string;
}

export interface StudioCriterion {
  label: string;
  score: number;
  comment: string;
}

export interface StudioFeedback {
  score: number;
  verdict: string;
  criteria: StudioCriterion[];
  coachNote: string;
  revision: string;
  source: "live" | "scripted";
}

/* --------------------------------------------------------------- weaving */

export interface WeaveParams {
  intention: string;
  /** Warp threads (columns), 8–24. */
  warp: number;
  /** Weft rows, 8–24. */
  weft: number;
  palette: { warp: string; weft: string; accent: string };
  motif: "cloud" | "lozenge" | "bird" | "wave" | "star";
  seed: number;
}

/**
 * Deterministic output of the shared weaving engine.
 * cell values: 0 = ground/weft float, 1 = warp lift, 2 = accent thread.
 */
export interface WeavePattern {
  cols: number;
  rows: number;
  cells: number[][];
  /** Punch-card rows (Jacquard framing) as binary strings. */
  cards: string[];
  /** Heddle lift plan for the Han loom framing: per row, the lifted warp indices. */
  liftPlan: number[][];
  /** Human-readable reading of the intention, generated deterministically. */
  inscription: L;
}

/* ------------------------------------------------------------------- app */

export interface Conversation {
  target: ChatTarget;
  messages: ChatMessage[];
  updatedAt: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "persona";
  personaId?: PersonaId;
  text: string;
  translation?: string;
  createdAt: number;
  mood?: Mood;
  contextCard?: ChatResult["contextCard"];
  followUps?: string[];
  source?: "live" | "scripted";
}

export interface MemoryNote {
  id: string;
  label: L;
  value: string;
  at: number;
}

export const GROUP_ID = "group" as const;

export const isPersonaId = (v: string): v is PersonaId =>
  ["confucius", "napoleon", "dufu", "ibnbattuta", "ada", "artisan"].includes(v);
