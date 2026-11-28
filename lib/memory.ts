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

const EXTRACTORS: Extractor[] = [
  {
    re: /(?:我叫|我的名字是|叫我)\s*([^\s，。,.!?！？、]{1,16})/,
    label: { zh: "名字", en: "Name" },
    group: 1,
  },
  {
    re: /(?:my name is|call me)\s+([A-Za-z\u4e00-\u9fa5][A-Za-z\u4e00-\u9fa5 .'-]{0,24})/i,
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
    re: /(?:I (?:study|major in)|I'm studying)\s+([^.,!?]{2,40})/i,
    label: { zh: "身份", en: "Studying" },
    group: 1,
  },
  {
    re: /我(?:喜欢|热爱|最爱)\s*([^，。,.!?！？]{1,30})/,
    label: { zh: "喜欢", en: "Likes" },
    group: 1,
  },
  {
    re: /I (?:really )?(?:like|love|enjoy)\s+([^.,!?]{1,48})/i,
    label: { zh: "喜欢", en: "Likes" },
    group: 1,
  },
  {
    re: /我(?:住在|来自)\s*([^，。,.!?！？]{1,20})/,
    label: { zh: "所在", en: "Based in" },
    group: 1,
  },
  {
    re: /I (?:live in|am from)\s+([^.,!?]{1,32})/i,
    label: { zh: "所在", en: "Based in" },
    group: 1,
  },
];

export function extractMemory(text: string): MemoryNote | null {
  const clean = text.trim();
  if (!clean) return null;
  for (const ex of EXTRACTORS) {
    const m = clean.match(ex.re);
    const value = m?.[ex.group]?.trim();
    if (value && value.length > 0) {
      return {
        id: uid(),
        label: ex.label,
        value: value.slice(0, 60),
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
