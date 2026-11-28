import type { MemoryNote } from "@/lib/types";

/**
 * Lightweight, deterministic memory extraction.
 * Runs in the browser; the resulting notes are the only personal data we keep,
 * stored in localStorage and never sent anywhere except the AI prompt.
 */

const uid = () => Math.random().toString(36).slice(2, 10);

type Extractor = {
  re: RegExp;
  label: { zh: string; en: string };
  group: number;
};

/** Words that end a sentence-like capture but are never part of a value. */
const TAIL_STOPWORDS = new Set([
  "and", "but", "or", "so", "because", "when", "while", "if", "that", "who", "which",
  "please", "thanks", "thank", "too", "also", "very", "really", "a", "an", "the", "i",
  "my", "me", "is", "am", "are", "was", "were", "的", "了", "吗", "呢", "吧", "啊",
]);

/** First words after "I'm ..." that are never a name. */
const NOT_A_NAME = new Set([
  "a", "an", "the", "not", "no", "sorry", "sure", "glad", "happy", "here", "back", "done",
  "tired", "fine", "okay", "curious", "interested", "afraid", "wondering", "going", "trying",
  "still", "just", "really", "now", "so", "yes", "confused", "new", "from", "looking",
  "learning", "studying", "working", "reading", "writing", "into", "currently", "very",
]);

const NAME_WORDS = "([A-Za-z][A-Za-z'’.-]*(?:\\s+[A-Za-z][A-Za-z'’.-]*){0,2})";
/** Greedy: for captures that run to the end of a clause. */
const CLAUSE = "([^.,!?;，。！？；]{1,48})";
/** Lazy: for captures that must stop at an anchor that follows. */
const CLAUSE_UNTIL = "([^.,!?;，。！？；]{1,48}?)";

const EXTRACTORS: Extractor[] = [
  {
    re: /(?:我叫|我的名字是|叫我)\s*([^\s，。,.!?！？、]{1,16})/,
    label: { zh: "名字", en: "Name" },
    group: 1,
  },
  {
    re: new RegExp(`(?:my name is|call me)\\s+${NAME_WORDS}`, "i"),
    label: { zh: "名字", en: "Name" },
    group: 1,
  },
  {
    // "I'm Lin." / "I am Alice Chen," — only a capitalised 1–3 word value.
    re: /\bI(?:'m| am)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})\s*(?:[.,!;?]|$)/,
    label: { zh: "名字", en: "Name" },
    group: 1,
  },
  {
    re: /我(?:是|在读|在)\s*([^，。,.!?！？]{2,24}?)专业/,
    label: { zh: "身份", en: "Studying" },
    group: 1,
  },
  {
    re: /我(?:是|在读|在)\s*([^，。,.!?！？]{2,24}?)(?:的)?(?:大学生|学生|研究生|学院|大学)/,
    label: { zh: "身份", en: "Studying" },
    group: 1,
  },
  {
    re: new RegExp(`my major is\\s+${CLAUSE}`, "i"),
    label: { zh: "身份", en: "Studying" },
    group: 1,
  },
  {
    re: new RegExp(`(?:I\\s+(?:study|major in)|I(?:'m| am) studying|studying)\\s+${CLAUSE}`, "i"),
    label: { zh: "身份", en: "Studying" },
    group: 1,
  },
  {
    re: new RegExp(`\\bI(?:'m| am) an?\\s+${CLAUSE_UNTIL}\\s+(?:student|major)\\b`, "i"),
    label: { zh: "身份", en: "Studying" },
    group: 1,
  },
  {
    re: /(?:student|studying|study)(?:\s+\w+){0,3}?\s+at\s+([^.,!?;，。！？；]{2,40})/i,
    label: { zh: "所在", en: "Based in" },
    group: 1,
  },
  {
    re: /\bI(?:'m| am) a student in\s+([^.,!?;，。！？；]{1,32})/i,
    label: { zh: "所在", en: "Based in" },
    group: 1,
  },
  {
    re: /我(?:喜欢|热爱|最爱)\s*([^，。,.!?！？]{1,30})/,
    label: { zh: "喜欢", en: "Likes" },
    group: 1,
  },
  {
    re: new RegExp(
      `\\b(?:I\\s+(?:really\\s+)?(?:like|love|enjoy)|I(?:'m| am) into|my hobby is|hobbies:)\\s+${CLAUSE}`,
      "i",
    ),
    label: { zh: "喜欢", en: "Likes" },
    group: 1,
  },
  {
    re: /我(?:住在|来自)\s*([^，。,.!?！？]{1,20})/,
    label: { zh: "所在", en: "Based in" },
    group: 1,
  },
  {
    re: /\b(?:I\s+live in|I(?:'m| am) from|I(?:'m| am) based in|I(?:'m| am) living in)\s+([^.,!?;，。！？；]{1,32})/i,
    label: { zh: "所在", en: "Based in" },
    group: 1,
  },
];

/** Trims punctuation and trailing filler words from a captured value. */
function tidy(value: string): string {
  let s = value
    .replace(/^[\s"'“”‘'(（]+|[\s"'“”‘').。,，!！?？;；:：)）]+$/g, "")
    .trim();

  // Drop filler at the end of an English capture: "Lin and I" -> "Lin".
  for (let i = 0; i < 3 && /^[A-Za-z][A-Za-z'’.-]*(\s+[A-Za-z][A-Za-z'’.-]*)+$/.test(s); i++) {
    const parts = s.split(/\s+/);
    const last = parts[parts.length - 1].toLowerCase();
    if (!TAIL_STOPWORDS.has(last)) break;
    s = parts.slice(0, -1).join(" ");
  }
  return s.trim();
}

export function extractMemory(text: string): MemoryNote | null {
  const clean = text.trim();
  if (!clean) return null;
  for (const ex of EXTRACTORS) {
    const m = clean.match(ex.re);
    if (!m) continue;
    const raw = m[ex.group];
    if (!raw) continue;
    if (ex.label.en === "Name" && NOT_A_NAME.has(raw.trim().toLowerCase())) continue;
    const value = tidy(raw).slice(0, 60);
    if (value) {
      return {
        id: uid(),
        label: ex.label,
        value,
        at: Date.now(),
      };
    }
  }
  return null;
}

export function mergeMemory(notes: MemoryNote[], next: MemoryNote | null): MemoryNote[] {
  if (!next) return notes;
  const norm = (s: string) => s.toLowerCase().replace(/\s+/g, "");
  const filtered = notes.filter(
    (n) => !(n.label.en === next.label.en && norm(n.value) === norm(next.value)),
  );
  return [...filtered, next].slice(-8);
}

/** Strings handed to the model. Kept factual and short. */
export function memoryToPrompt(notes: MemoryNote[]): string[] {
  return notes.map((n) => `${n.label.en}: ${n.value}`);
}
