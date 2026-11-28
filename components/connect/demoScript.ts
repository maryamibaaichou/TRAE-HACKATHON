import type { L, Lang } from "@/lib/types";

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
  reply: L;
}

/** Comment replies on Moments posts. */
export const DEMO_COMMENTS: DemoComment[] = [
  {
    postId: "fun-dufu-cocoa",
    q: "杜甫，你胆子真是肥嘟嘟的，敢公开等人喝热可可",
    reply: { zh: "我胆子哪有肥嘟嘟，是被秋风吹瘦的。可可我先替你温着，你来了别嫌碗有个缺口。", en: "Bold? The autumn wind has worn me thin. I will keep the cocoa warm; forgive the chip in the bowl when you arrive." },
  },
  {
    postId: "fun-libai-selfie",
    q: "这个角度，中国人能飞",
    reply: { zh: "不是中国人能飞，是太白兄喝飞了。图我已经存了，第 38 张。", en: "It is Taibai taking flight on wine. I have already saved the picture — number38." },
  },
];

export function matchDemoComment(postId: string, text: string, lang: Lang): string | null {
  const n = normalize(text);
  return DEMO_COMMENTS.find((d) => d.postId === postId && normalize(d.q) === n)?.reply[lang] ?? null;
}

