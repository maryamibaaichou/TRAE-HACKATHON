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
  target: { zh: "目标纹样", en: "Target cloth" },
  yourMachine: { zh: "你的机器", en: "Your machine" },
  nextLevel: { zh: "下一关", en: "Next level" },
  seeEnding: { zh: "看结语", en: "Read the ending" },
  pickCard: { zh: "选一张卡，让机器跑", en: "Pick a card and run the machine" },
  pickThread: { zh: "换一批丝", en: "Change the thread" },
  chooseMotif: { zh: "挑纹样", en: "Choose a motif" },
  chooseColour: { zh: "配丝色", en: "Choose a colour" },
  askAjin: { zh: "请阿锦过目", en: "Ask A-Jin to look" },
  deliver: { zh: "交付这段锦", en: "Deliver this brocade" },
  nextCustomer: { zh: "下一位客人", en: "Next customer" },
  noResult: { zh: "还没有点评。写完草稿，请 TA 读一读。", en: "No critique yet. Write a draft and ask for a reading." },
} satisfies Record<string, L>;

/**
 * Shared studio chrome, aligned with Dev 2's WeChat Moments shell:
 * green 44px primary buttons, white cards with hairline dividers, grey grouped
 * surfaces, link-blue names, fact cards with a 3px coloured left border.
 */
export const primaryButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#07C160] px-4 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#06ad56] disabled:cursor-not-allowed disabled:opacity-45";

export const ghostButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 text-[14px] text-[#191919] transition-colors duration-200 hover:border-[#07C160] hover:text-[#07C160] disabled:cursor-not-allowed disabled:opacity-45";

export const quietButton =
  "inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-[12px] text-[#888888] transition-colors duration-200 hover:bg-[#F7F7F7] hover:text-[#07C160] disabled:cursor-not-allowed disabled:opacity-45";

export const cardClass = "rounded-lg border border-[#E5E5E5] bg-white";

export const eyebrowClass = "text-[12px] font-medium text-[#888888]";

export const inputClass =
  "w-full rounded-md border border-[#E5E5E5] bg-[#F7F7F7] px-3.5 py-2.5 text-[15px] leading-[1.6] text-[#191919] outline-none transition-colors duration-200 placeholder:text-[#B2B2B2] focus:border-[#07C160] focus:bg-white disabled:opacity-60";

export const factCardClass = "rounded border-l-[3px] border-[#576B95] bg-[#F7F7F7]";

export const nameClass = "text-[#576B95]";
