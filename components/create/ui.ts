import type { L } from "@/lib/types";

/**
 * Local bilingual strings for chrome that is specific to the studio.
 * `lib/i18n.ts` is owned by Dev 1 and locked, so anything that is not in the
 * shared dictionary lives here as data and is read through `pick()`.
 */
export const STUDIO_COPY = {
  commission: { zh: "委托书", en: "Commission" },
  criteria: { zh: "三项标准", en: "Three criteria" },
  copy: { zh: "复制", en: "Copy" },
  copied: { zh: "已复制", en: "Copied" },
  characters: { zh: "字", en: "chars" },
  trackText: { zh: "文字", en: "Words" },
  trackWeaving: { zh: "织造", en: "Loom" },
  patternReady: { zh: "纹样已上机", en: "On the loom" },
  noResult: { zh: "还没有点评。写完草稿，请 TA 读一读。", en: "No critique yet. Write a draft and ask for a reading." },
} satisfies Record<string, L>;

export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-[2px] bg-gold px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-gold-soft disabled:pointer-events-none disabled:opacity-40";

export const ghostButton =
  "inline-flex items-center justify-center gap-2 rounded-[2px] border border-ink/25 px-4 py-2 text-sm text-ink transition-colors duration-200 hover:border-ink/60 disabled:pointer-events-none disabled:opacity-40";

export const quietButton =
  "inline-flex items-center justify-center gap-1.5 rounded-[2px] border border-transparent px-2.5 py-1.5 text-xs text-ink-soft transition-colors duration-200 hover:border-gold/40 hover:text-ink disabled:pointer-events-none disabled:opacity-40";

export const cardClass = "paper-panel rounded-sm";

export const eyebrowClass =
  "text-[10px] uppercase tracking-[0.32em] text-gold";
