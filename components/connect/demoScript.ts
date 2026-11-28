import type { ChatTarget, Lang } from "@/lib/types";
import { PERSONA_MAP } from "@/lib/personas";

/**
 * Pitch demo script: when the presenter types one of these exact lines (spaces and
 * punctuation ignored), the reply is fixed, so the live demo never depends on the
 * network or on the model's mood. Anything else goes to the normal AI path.
 */

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]/gu, "");
}

export interface DemoComment {
  postId: string;
  q: string;
  reply: string;
}

/** Comment replies on Moments posts. */
export const DEMO_COMMENTS: DemoComment[] = [
  {
    postId: "fun-dufu-cocoa",
    q: "杜甫，你胆子真是肥嘟嘟的，敢公开等人喝热可可",
    reply: "我胆子哪有肥嘟嘟，是被秋风吹瘦的。可可我先替你温着，你来了别嫌碗有个缺口。",
  },
  {
    postId: "fun-libai-selfie",
    q: "这个角度，中国人能飞",
    reply: "不是中国人能飞，是太白兄喝飞了。图我已经存了，第 38 张。",
  },
];

export function matchDemoComment(postId: string, text: string): string | null {
  const n = normalize(text);
  return DEMO_COMMENTS.find((d) => d.postId === postId && normalize(d.q) === n)?.reply ?? null;
}

export interface DemoChat {
  target: ChatTarget;
  q: string;
  /** For the group room use "Name — text" lines. */
  reply: string;
  followUps?: string[];
  /** Curated fact from lib/personas.ts to show as the context card: [personaId, factId]. */
  fact?: [keyof typeof PERSONA_MAP, string];
}

/** DM and group-room replies. */
export const DEMO_CHAT: DemoChat[] = [
  {
    target: "dufu",
    q: "你好杜甫，我叫小林，川大的，明天还有早八",
    reply: "早八？我在草堂那几年，天一亮鸡就叫，比你们的闹钟还准。小林，早点睡，屋顶要是漏雨，就把床往里挪一挪。",
    followUps: ["草堂现在还在吗？", "您和李白真的很要好吗？", "教我写一句关于成都的诗"],
    fact: ["dufu", "du-1"],
  },
  {
    target: "dufu",
    q: "杜甫，你还记得我是谁吗？",
    reply: "怎会忘？小林，川大的，明天还有早八。问完这句，快去睡。",
    followUps: ["晚安，杜甫", "那你明天叫我起床"],
  },
  {
    target: "group",
    q: "我去kskbl",
    reply: "阿达·洛芙莱斯 — zdjd？别骗我，我去看看。\n杜甫 — 子美也开播了，真的假的？……算了，我这茅屋只能播风声。\n拿破仑·波拿巴 — wkzkbl！全军集合，进直播间。",
    followUps: ["真开播了！", "你们也会刷直播？"],
  },
  {
    target: "group",
    q: "@孔子 期末周太卷了，我是爷们，但我顶不住了",
    reply: "孔子 — 说自己是爷们，又承认顶不住——知之为知之，不知为不知，诚实，可嘉。今天只温一章，温完就睡，明天再做爷们。\n拿破仑·波拿巴 — 我是爷们！——我当年也这么喊，然后就被送去了厄尔巴岛。",
    followUps: ["那我去温一章", "拿破仑你后来怎么样了？"],
  },
  {
    target: "group",
    q: "@拿破仑 你看了《牛来》吗？",
    reply: "拿破仑·波拿巴 — 看了。86 分钟，我坐成了一座雕像。烂到极致，高低得尝尝咸淡——我宣布：牛市要来。\n伊本·白图泰 — 我在德里见过真的牛，比电影里的会动。",
    followUps: ["值得去看吗？", "牛市真的要来吗？"],
  },
  {
    target: "group",
    q: "明天就开学了，差一步美满",
    reply: "杜甫 — 差一步美满，我懂。我这辈子常常差一步就到驿站，天就黑了。\n伊本·白图泰 — 我出门差一步就满三十年，最后还是回家了。开学，也算一种回家。\n阿锦 — 线断了不怕，接上再织。明天见。",
  },
  {
    target: "ada",
    q: "阿达，AI 会取代程序员吗？",
    reply: "不会。机器自己不会“创造”任何东西，它只做我们知道怎么命令它去做的事——这个意思我 1843 年就写在笔记里了。所以别担心被取代，该担心的是：你的命令写对了吗？打孔卡上错一个孔，整匹布就废了。",
    followUps: ["那我该怎么学编程？", "打孔卡是什么？"],
  },
];

/** Fixed reply for a DM/group message, shaped like the chat API result (minus `source`). */
export function matchDemoChat(target: ChatTarget, text: string, lang: Lang) {
  const n = normalize(text);
  const hit = DEMO_CHAT.find((d) => d.target === target && normalize(d.q) === n);
  if (!hit) return null;
  const card = hit.fact ? PERSONA_MAP[hit.fact[0]].facts.find((f) => f.id === hit.fact![1]) : undefined;
  return {
    speakerId: target,
    reply: hit.reply,
    mood: "warm" as const,
    followUps: hit.followUps ?? [],
    contextCard: card
      ? { title: card.title[lang], body: card.body[lang], year: card.year, sourceNote: card.sourceNote?.[lang] }
      : undefined,
  };
}
