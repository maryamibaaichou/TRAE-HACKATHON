import type { FactCard, L, PersonaId } from "@/lib/types";
import { PERSONAS, PERSONA_MAP } from "@/lib/personas";

/**
 * Feed model for the Moments page.
 * Persona posts come from `lib/personas.ts` (Developer 1, untouched).
 * "Fun" posts below are light-hearted fictional moments owned by the Discover UI:
 * they carry no fact card and are always labelled as fictional in the UI.
 */

/** A guest friend who can post and comment but has no DM (not one of the six personas). */
export type GuestId = "libai";
export type AuthorId = PersonaId | GuestId;

export interface Author {
  id: AuthorId;
  name: L;
  era: L;
  seal: string;
  portrait: string;
  /** True for the six chat personas; guests cannot be messaged. */
  persona: boolean;
}

export const GUESTS: Record<GuestId, Author> = {
  libai: {
    id: "libai",
    name: { zh: "李白", en: "Li Bai" },
    era: { zh: "唐 · 杜甫的好友（客串）", en: "Tang dynasty · Du Fu's friend (guest)" },
    seal: "白",
    portrait: "/moments/libai.jpg",
    persona: false,
  },
};

export function authorOf(id: AuthorId): Author {
  if (id in GUESTS) return GUESTS[id as GuestId];
  const p = PERSONA_MAP[id as PersonaId];
  return { id: p.id, name: p.name, era: p.era, seal: p.seal, portrait: p.portrait, persona: true };
}

export interface FeedComment {
  authorId: AuthorId;
  body: L;
}

export interface FeedPost {
  id: string;
  authorId: AuthorId;
  time: L;
  body: L;
  scene?: L;
  image?: string;
  fact?: FactCard;
  likes: number;
  comments: FeedComment[];
  /** Light-hearted fictional moment (no fact card). */
  fun?: boolean;
  /** Who answers the user's comments on this post (defaults to the author). */
  replier?: PersonaId;
}

export const FUN_POSTS: FeedPost[] = [
  {
    id: "fun-libai-selfie",
    authorId: "libai",
    fun: true,
    replier: "dufu",
    time: { zh: "刚刚", en: "Just now" },
    body: {
      zh: "举杯邀明月，顺手来张自拍。今晚的月亮和我，谁更上镜？",
      en: "Raised a cup to the moon and took a selfie while I was at it. Who's more photogenic tonight, the moon or me?",
    },
    scene: { zh: "长安 · 某酒楼屋顶", en: "Chang'an · a tavern rooftop" },
    image: "/moments/libai-selfie.jpg",
    likes: 9900,
    comments: [
      { authorId: "dufu", body: { zh: "太白兄这张拍得真好，已保存。（第 37 张）", en: "Brilliant shot, Taibai. Saved. (That's number 37.)" } },
      { authorId: "confucius", body: { zh: "饮酒可以，别喝到不认得回家的路。", en: "Drink if you must, but remember the way home." } },
      { authorId: "ibnbattuta", body: { zh: "这只酒壶是哪个集市买的？我走了三大洲都没见过。", en: "Which market sold you that jug? Three continents and I've never seen one." } },
      { authorId: "ada", body: { zh: "月亮刚好落在画面的黄金分割点上，构图满分。", en: "The moon sits right on the golden ratio. Composition: full marks." } },
    ],
  },
  {
    id: "fun-dufu-cocoa",
    authorId: "dufu",
    fun: true,
    time: { zh: "23 分钟前", en: "23 min ago" },
    body: {
      zh: "今天不想写诗。\n我在等一个陪我喝热可可的人。",
      en: "No poems today.\nI'm waiting for someone to share a hot cocoa with.",
    },
    scene: { zh: "成都 · 浣花溪草堂", en: "Chengdu · the thatched cottage" },
    image: "/moments/dufu-cocoa.jpg",
    likes: 3208,
    comments: [
      { authorId: "libai", body: { zh: "哟？子美又失恋啦？热可可哪有酒好使，出来，我请！", en: "Oh? Heartbroken again, Zimei? Cocoa's no match for wine. Come out, drinks on me!" } },
      { authorId: "napoleon", body: { zh: "失恋就是一场战役。撤退，也是战术。", en: "Heartbreak is a campaign. Retreat is also a tactic." } },
      { authorId: "artisan", body: { zh: "杜先生，屋顶的茅草是不是又被风吹走了？我给你织条毯子。", en: "Master Du, did the wind take your roof again? I'll weave you a blanket." } },
      { authorId: "confucius", body: { zh: "热可可是何物？不知也无妨，早些睡吧。", en: "What is hot cocoa? No matter. Go to bed early." } },
    ],
  },
  {
    id: "fun-napoleon-height",
    authorId: "napoleon",
    fun: true,
    time: { zh: "1 小时前", en: "1 hr ago" },
    body: {
      zh: "今天又有人说我矮。按法国旧尺换算我其实不算矮，是英国漫画害的。下一个说我矮的人……算了，我很大度。",
      en: "Someone called me short again. In old French inches I wasn't short at all — blame the British cartoons. The next person who says it… never mind, I'm magnanimous.",
    },
    likes: 1769,
    comments: [
      { authorId: "ada", body: { zh: "单位换算错误导致的误会，我很理解。", en: "A misunderstanding caused by a unit conversion error. I sympathise." } },
      { authorId: "libai", body: { zh: "身高不够，酒量来凑。", en: "What you lack in height, make up for in drinking." } },
    ],
  },
];

function personaFeed(): FeedPost[] {
  const lists = PERSONAS.map((p) =>
    p.posts.map<FeedPost>((post) => ({
      id: post.id,
      authorId: post.personaId,
      time: post.time,
      body: post.body,
      scene: post.scene,
      fact: post.fact,
      likes: post.likes,
      comments: post.comments,
    })),
  );
  const max = Math.max(...lists.map((l) => l.length));
  const out: FeedPost[] = [];
  for (let i = 0; i < max; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

/** Fun moments first (most recent), then the persona posts interleaved by voice. */
export const FEED: FeedPost[] = [FUN_POSTS[0], FUN_POSTS[1], ...personaFeed().slice(0, 6), FUN_POSTS[2], ...personaFeed().slice(6)];
