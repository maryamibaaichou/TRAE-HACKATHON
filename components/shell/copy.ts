import type { L, Lang } from "@/lib/types";
import { t } from "@/lib/i18n";

/**
 * Bilingual UI copy needed by the shell, Discover and Connect that is not yet in
 * `lib/i18n.ts`. Kept local so this branch never edits Developer 1's dictionary;
 * these keys can be moved into `UI` during integration without changing callers.
 */
const LOCAL: Record<string, L> = {
  tablePersonas: { zh: "长桌上的六位", en: "Six at the long table" },
  traits: { zh: "气质", en: "Temperament" },
  factsHeading: { zh: "史实卡片", en: "Fact cards" },
  momentsHeading: { zh: "动态", en: "Moments" },
  like: { zh: "共鸣", en: "Resonate" },
  liked: { zh: "已共鸣", en: "Resonated" },
  close: { zh: "关闭", en: "Close" },
  members: { zh: "在座", en: "At the table" },
  enterToSend: { zh: "Enter 发送 · Shift+Enter 换行", en: "Enter to send · Shift+Enter for a new line" },
  sourceLabel: { zh: "回复来源", en: "Reply source" },
  viewProfile: { zh: "查看人物", en: "View profile" },
  readMore: { zh: "了解更多", en: "Read more" },
  primaryNav: { zh: "主导航", en: "Primary navigation" },
  basis: { zh: "依据", en: "Basis" },
  aboutHeading: { zh: "简介", en: "About" },
  typing: { zh: "对方正在输入…", en: "Typing…" },
  pinned: { zh: "置顶", en: "Pinned" },
  mention: { zh: "@ 群成员", en: "Mention a member" },
  comment: { zh: "评论", en: "Comment" },
  commentPlaceholder: { zh: "说点什么……", en: "Say something…" },
  replyTo: { zh: "回复", en: "replied to" },
  voice: { zh: "语音", en: "Voice message" },
  toText: { zh: "转文字", en: "Show text" },
  nickname: { zh: "孤独风中一匹狼", en: "Lone Wolf in the Wind" },
};

/** Starter lines for the group room (the personas carry their own DM starters). */
export const GROUP_STARTERS: L[] = [
  { zh: "你们怎么看今天的人工智能？", en: "What do you all make of today's AI?" },
  { zh: "如果只能带一样东西穿越到 2026 年，你们带什么？", en: "If you could bring one thing to 2026, what would it be?" },
  { zh: "我是成都的大学生，你们谁来过成都？", en: "I'm a student in Chengdu. Which of you has been here?" },
];

/** Dictionary first, then local copy; falls back to the key like `t()` does. */
export function tx(key: string, lang: Lang): string {
  const local = LOCAL[key];
  if (local) return local[lang];
  return t(key, lang);
}

/** 1284 → 1.3k, 980 → 980 */
export function compactCount(n: number): string {
  if (n < 1000) return String(n);
  const v = n / 1000;
  return `${v >= 10 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")}k`;
}
