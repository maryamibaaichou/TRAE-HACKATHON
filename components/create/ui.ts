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
  continue: { zh: "继续", en: "Continue" },
  restart: { zh: "再走一次", en: "Try again" },
  artefact: { zh: "你们的成果", en: "What you made together" },
  yourChoices: { zh: "你的选择", en: "Your choices" },
  writeOwn: { zh: "想自己写一句？请 TA 点评", en: "Prefer your own words? Ask for a reading" },
  historyNote: { zh: "史实注脚", en: "Historical note" },
  noResult: { zh: "还没有点评。写完草稿，请 TA 读一读。", en: "No critique yet. Write a draft and ask for a reading." },
} satisfies Record<string, L>;

/**
 * Shared studio chrome, aligned with Dev 2's shell:
 * gold 44px primary buttons with light text, ivory ghost buttons with a jade
 * hover, ivory inputs that turn paper-white on focus, paper-panel cards.
 */
export const primaryButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-gold px-4 font-display text-[15px] text-[#fffaf0] transition-colors duration-200 hover:bg-[#9a7234] disabled:cursor-not-allowed disabled:opacity-45";

export const ghostButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-gold/40 bg-ivory/70 px-4 font-display text-[14px] text-ink-soft transition-colors duration-200 hover:border-jade hover:text-jade disabled:cursor-not-allowed disabled:opacity-45";

export const quietButton =
  "inline-flex items-center justify-center gap-1.5 rounded-sm px-2 py-1.5 text-[12px] text-muted transition-colors duration-200 hover:bg-ivory-deep/60 hover:text-jade disabled:cursor-not-allowed disabled:opacity-45";

export const cardClass = "paper-panel rounded-sm";

export const eyebrowClass = "text-[10.5px] uppercase tracking-[0.3em] text-gold";

export const inputClass =
  "w-full rounded-sm border border-input bg-ivory/60 px-3.5 py-2.5 text-[15px] leading-[1.6] text-ink outline-none transition-colors duration-200 placeholder:text-muted focus:border-gold focus:bg-paper disabled:opacity-60";

export const factCardClass =
  "rounded-r-sm border-l-2 border-gold bg-ivory-deep/45";
