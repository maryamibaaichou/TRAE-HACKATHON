import type { L } from "@/lib/types";

/**
 * Ada Lovelace's workshop: three small puzzles about her actual ideas.
 * A punched card is a list of instructions; the loom follows it exactly.
 * Level 1 — a card produces a pattern (instructions, not magic).
 * Level 2 — same card, different thread (a program is separate from its data).
 * Level 3 — one wrong hole changes the cloth (check the instructions: debugging).
 */

export type Card = number[][];

export const ADA_GRID = 8;

export const ADA_PATTERNS = {
  diamond: [
    "00011000",
    "00111100",
    "01111110",
    "11111111",
    "11111111",
    "01111110",
    "00111100",
    "00011000",
  ],
  cross: [
    "10000001",
    "01000010",
    "00100100",
    "00011000",
    "00011000",
    "00100100",
    "01000010",
    "10000001",
  ],
  checker: [
    "10101010",
    "01010101",
    "10101010",
    "01010101",
    "10101010",
    "01010101",
    "10101010",
    "01010101",
  ],
} as const;

export type AdaPatternId = keyof typeof ADA_PATTERNS;

export function cardFromRows(rows: readonly string[]): Card {
  return rows.map((row) => row.split("").map((cell) => (cell === "1" ? 1 : 0)));
}

export function sameCard(a: Card, b: Card): boolean {
  return a.every((row, r) => row.every((value, c) => value === b[r]?.[c]));
}

/** 1-based row numbers where the two cards differ — the debugging hint. */
export function diffRows(a: Card, b: Card): number[] {
  const rows: number[] = [];
  a.forEach((row, r) => {
    if (row.some((value, c) => value !== b[r]?.[c])) rows.push(r + 1);
  });
  return rows;
}

export function flipHole(card: Card, r: number, c: number): Card {
  return card.map((row, ri) =>
    row.map((value, ci) => (ri === r && ci === c ? (value ? 0 : 1) : value)),
  );
}

/** Three punched holes are wrong in the machine's card for level 3. */
export const ADA_BUGS: Array<[number, number]> = [
  [0, 3],
  [3, 0],
  [7, 4],
];

export const ADA_PALETTES = [
  { id: "indigo", name: { zh: "青金", en: "Indigo" }, warp: "#1e4a40", weft: "#ece2cf" },
  { id: "cinnabar", name: { zh: "朱砂", en: "Cinnabar" }, warp: "#a33a2f", weft: "#f5efe2" },
  { id: "jade", name: { zh: "青玉", en: "Jade" }, warp: "#133029", weft: "#dfe6dd" },
] as const;

export interface AdaLevel {
  title: L;
  instruction: L;
  success: L;
  concept: L;
}

export const ADA_LEVELS: AdaLevel[] = [
  {
    title: { zh: "第一关：卡片就是指令", en: "Level 1 — A card is a list of instructions" },
    instruction: {
      zh: "机器不会自己想花样，它只读卡片上的孔。哪一张卡能织出左边这块布？选一张，让机器跑给你看。",
      en: "The machine never invents a pattern; it only reads holes in a card. Which card weaves the cloth on the left? Pick one and watch it run.",
    },
    success: { zh: "对了，就是这张卡。", en: "That's the card." },
    concept: {
      zh: "没有孔，就没有花纹。机器做的每一步，都来自人事先写下的指令。",
      en: "No holes, no pattern. Every step the machine takes comes from instructions a person wrote first.",
    },
  },
  {
    title: { zh: "第二关：指令和材料是两回事", en: "Level 2 — Instructions are not materials" },
    instruction: {
      zh: "这次卡片已经完全正确，可织出来的布还是不一样。问题不在卡片，在丝。选对丝线，让两块布完全相同。",
      en: "This time the card is exactly right, yet the cloth still differs. The problem is not the card — it's the thread. Choose the thread that makes the two cloths identical.",
    },
    success: { zh: "同一张卡，同一批丝，同一块布。", en: "Same card, same thread, same cloth." },
    concept: {
      zh: "指令不变，换一批丝，布就变了。这正是阿达看清的事：程序和它处理的东西，可以分开来看。",
      en: "Keep the instructions, change the thread, and the cloth changes. Ada saw exactly this: a program and the material it works on can be thought about separately.",
    },
  },
  {
    title: { zh: "第三关：找出打错的孔", en: "Level 3 — Find the wrong holes" },
    instruction: {
      zh: "机器只会照做，不会替你检查。这张卡里有三个孔打错了，所以布走样了。点一点卡片上的格子，把孔改对。",
      en: "The machine obeys; it never checks. Three holes in this card are wrong, so the cloth has gone wrong. Tap the squares to fix the holes.",
    },
    success: { zh: "三个错误都修好了，布也对了。", en: "All three fixed — and the cloth is right." },
    concept: {
      zh: "一个孔打错，花纹对应的部分就变了。机器不会判断对错，所以指令必须人来检查——这就是调试。",
      en: "One wrong hole changes the corresponding part of the pattern. The machine cannot judge right from wrong, so a person must check the instructions — that is debugging.",
    },
  },
];

export const ADA_FINALE = {
  quote: {
    zh: "「分析机织出代数的花纹，正如提花机织出花朵与叶子。」",
    en: "“The Analytical Engine weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves.”",
  },
  source: {
    zh: "—— 阿达·洛芙莱斯，1843 年，为巴贝奇分析机所写的注记",
    en: "— Ada Lovelace, 1843, in her notes on Babbage's Analytical Engine",
  },
  takeaway: {
    zh: "这三关用简化织机类比指令、材料与检查，并非复原分析机。她在 1843 年注记中提出的伯努利数计算方案，常被称为第一段公开发表的计算机程序；分析机当时没有建成。",
    en: "These puzzles use a simplified loom analogy for instructions, materials and checking; they do not reconstruct the Analytical Engine. Her proposed Bernoulli-number computation in the 1843 Notes is often called the first published computer program; the Engine was not built.",
  },
};
