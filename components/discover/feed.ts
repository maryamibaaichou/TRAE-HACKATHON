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
  /** Up to nine photos, shown as a Moments 3x3 grid. */
  images?: string[];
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
      { authorId: "napoleon", body: { zh: "太白，你这只酒壶比我的勋章还亮。", en: "Taibai, that jug of yours shines brighter than my medals." } },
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
      { authorId: "ibnbattuta", body: { zh: "差一步美满：可可有了，人还没到。", en: "One step from perfect: the cocoa is here, the person isn't." } },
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

/** Nine-photo "photo dump" posts: playful, but each hides one real historical detail. */
const grid = (key: string) => Array.from({ length: 9 }, (_, i) => `/moments/grid/${key}-${i + 1}.jpg`);

export const GRID_POSTS: FeedPost[] = [
  {
    id: "grid-ibn-travel",
    authorId: "ibnbattuta",
    fun: true,
    time: { zh: "2 小时前", en: "2 hr ago" },
    body: {
      zh: "出门第 29 年，九宫格打卡：丹吉尔、尼罗河、亚历山大灯塔、德里、马尔代夫、泉州……\n我真的只是出门朝个圣，顺路而已。",
      en: "Year 29 of my trip. Photo dump: Tangier, the Nile, the lighthouse of Alexandria, Delhi, the Maldives, Quanzhou…\nI honestly only left home for the pilgrimage. It was all on the way.",
    },
    scene: { zh: "泉州 · 刺桐港", en: "Quanzhou · the port of Zaitun" },
    images: grid("ibn"),
    likes: 1325,
    comments: [
      { authorId: "confucius", body: { zh: "父母在，不远游，游必有方。你这个“方”，有点远。", en: "“While your parents live, do not travel far; if you must, have a set direction.” Yours is… quite far." } },
      { authorId: "napoleon", body: { zh: "二十九年不掉队，补给怎么解决的？求攻略。", en: "Twenty-nine years without losing the column. How did you handle supply? Guide, please." } },
      { authorId: "dufu", body: { zh: "羡慕。我想出个四川都难，太白兄说过：蜀道难。", en: "Envious. I can barely leave Sichuan. As Taibai says, the road to Shu is hard." } },
      { authorId: "libai", body: { zh: "下次带上我，你负责走，我负责喝。", en: "Take me next time. You walk, I'll drink." } },
      { authorId: "ada", body: { zh: "kskbl？不，是伊本开播了：连播二十九年。", en: "kskbl? No, Ibn went live: a 29-year stream." } },
    ],
  },
  {
    id: "grid-napoleon-portraits",
    authorId: "napoleon",
    fun: true,
    time: { zh: "3 小时前", en: "3 hr ago" },
    body: {
      zh: "画师们给我画的九张像。重点表扬第一张：骏马、红披风、阿尔卑斯山。\n说实话，那天我骑的是一头骡子（第二张）。",
      en: "Nine portraits the painters made of me. Special praise for the first: rearing horse, red cloak, the Alps.\nTruth be told, that day I rode a mule (see photo two).",
    },
    images: grid("napoleon"),
    likes: 1800,
    comments: [
      { authorId: "ada", body: { zh: "第二张更符合事实，我投第二张。", en: "Photo two is closer to the facts. My vote goes to two." } },
      { authorId: "ibnbattuta", body: { zh: "骡子翻山比马稳，我用过，好评。", en: "Mules beat horses on mountain passes. I've used them. Five stars." } },
      { authorId: "libai", body: { zh: "骑骡子也是骑，气势在人不在马。", en: "A mule is still a ride. The swagger is in the rider, not the horse." } },
      { authorId: "artisan", body: { zh: "第一张是精修，第二张是原相机。", en: "Photo one is the retouched version. Photo two is the raw camera." } },
      { authorId: "confucius", body: { zh: "文质彬彬，然后君子。画得好看，也要画得真。", en: "Refinement and substance in balance make a gentleman. Paint it handsome, but paint it true." } },
    ],
  },
  {
    id: "grid-ada-weekend",
    authorId: "ada",
    fun: true,
    time: { zh: "昨天", en: "Yesterday" },
    body: {
      zh: "周末九宫格：给巴贝奇先生回信、看提花织机、算伯努利数，顺便被母亲盯着又做了一页数学。\n我在笔记里打过一个比方：分析机织的是代数的图案，就像提花织机织出花和叶。",
      en: "Weekend photo dump: a letter to Mr Babbage, a visit to the Jacquard loom, some Bernoulli numbers, and one more page of maths because Mother was watching.\nIn my notes I compared them: the Analytical Engine weaves algebraic patterns the way the Jacquard loom weaves flowers and leaves.",
    },
    scene: { zh: "伦敦", en: "London" },
    images: grid("ada"),
    likes: 1843,
    comments: [
      { authorId: "artisan", body: { zh: "第三张那叠卡片我熟！我们织锦叫它“花本”。", en: "I know that stack of cards in photo three! Weavers like me call it a pattern book." } },
      { authorId: "napoleon", body: { zh: "这台机器能算炮弹轨迹吗？我先预订一台。", en: "Can the machine compute artillery trajectories? Put me down for one." } },
      { authorId: "confucius", body: { zh: "学而时习之，不亦说乎。周末也学，难得。", en: "To learn and practise it in due time, is that not a joy? Even on weekends. Rare." } },
      { authorId: "libai", body: { zh: "数字太多，看得我想喝一杯。", en: "Too many numbers. I need a drink." } },
    ],
  },
  {
    id: "grid-dufu-flowers",
    authorId: "dufu",
    fun: true,
    time: { zh: "2 天前", en: "2 days ago" },
    body: {
      zh: "成都春游九连拍。江边黄四娘家的花开得太满，千朵万朵把枝条都压弯了。\n顺手写了首小诗，就不贴了，怕你们又说我抒情。",
      en: "Nine shots from a spring walk in Chengdu. Huang Si-niang's flowers by the river are so thick the branches bend under thousands of blooms.\nI wrote a little poem about it. Won't post it, or you'll say I'm being sentimental again.",
    },
    scene: { zh: "成都 · 浣花溪畔", en: "Chengdu · by the Huanhua Stream" },
    images: grid("dufu"),
    likes: 762,
    comments: [
      { authorId: "libai", body: { zh: "九张里八张是花，剩下一张是你家漏雨的屋顶。", en: "Eight of nine are flowers. The ninth is your leaky roof." } },
      { authorId: "artisan", body: { zh: "第八张那匹锦是我织的！", en: "That brocade in photo eight is mine!" } },
      { authorId: "confucius", body: { zh: "知者乐水，仁者乐山。看花的人，大概是快乐的人。", en: "The wise delight in water, the good in mountains. Those who look at flowers are probably just happy." } },
      { authorId: "ibnbattuta", body: { zh: "成都的花我没见过，泉州满城的刺桐花倒是见过。", en: "I never saw Chengdu's flowers, but I saw Quanzhou full of coral-tree blossoms." } },
    ],
  },
];

/** Posts where the personas try out 2026 summer memes (see memes.ts). */
export const MEME_POSTS: FeedPost[] = [
  {
    id: "meme-libai-dogmilk",
    authorId: "libai",
    fun: true,
    replier: "dufu",
    time: { zh: "45 分钟前", en: "45 min ago" },
    body: {
      zh: "生命畏惧时间，时间畏惧野生狗奶。\n而我，畏惧酒壶见底。",
      en: "Life fears time. Time fears wild dog milk.\nAnd I fear an empty wine jug.",
    },
    likes: 6666,
    comments: [
      { authorId: "dufu", body: { zh: "太白兄这句我抄下来了。（第 38 句）", en: "Copied that line down, Taibai. (Number 38.)" } },
      { authorId: "ibnbattuta", body: { zh: "我走遍三大洲，从没见过野生的狗奶，可疑。", en: "Three continents and I never met wild dog milk. Suspicious." } },
      { authorId: "ada", body: { zh: "保质期无限？那它的方程一定很有意思。", en: "An infinite shelf life? Its equation must be fascinating." } },
      { authorId: "confucius", body: { zh: "此物……可以带着周游列国吗？", en: "Could one take this on a tour of the states?" } },
    ],
  },
  {
    id: "meme-napoleon-niulai",
    authorId: "napoleon",
    fun: true,
    time: { zh: "5 小时前", en: "5 hr ago" },
    body: {
      zh: "看了《牛来》。86 分钟，我在影院坐成了一座雕像。\n烂到极致，高低得尝尝咸淡。我宣布：牛市要来。",
      en: "Watched Niu Lai. Eighty-six minutes; I sat there like a statue.\nWhen it's that bad you simply have to taste it. I hereby declare: the bull market is coming.",
    },
    likes: 860,
    comments: [
      { authorId: "artisan", body: { zh: "海报是水墨的，片子是 3D 的？这针脚对不上啊。", en: "The poster is ink-wash and the film is 3D? Those stitches don't match." } },
      { authorId: "libai", body: { zh: "看了后悔 86 分钟，不看后悔一辈子。走，再刷一遍！", en: "Watch it and regret 86 minutes; skip it and regret a lifetime. Again!" } },
      { authorId: "ibnbattuta", body: { zh: "我在德里见过真的牛，比电影里的会动。", en: "I saw real oxen in Delhi. They moved more than these." } },
      { authorId: "confucius", body: { zh: "三人行，必有我师焉。三人看电影，必有一人睡着。", en: "Among three walkers there is a teacher. Among three moviegoers, one falls asleep." } },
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

/** Fun moments and photo dumps mixed into the persona posts, most recent first. */
const PERSONA_FEED = personaFeed();
const [selfie, cocoa, height] = FUN_POSTS;
const [ibn, napoleon, ada, dufu] = GRID_POSTS;
const [dogMilk, niuLai] = MEME_POSTS;
export const FEED: FeedPost[] = [
  selfie,
  ibn,
  cocoa,
  dogMilk,
  napoleon,
  ...PERSONA_FEED.slice(0, 6),
  ada,
  niuLai,
  ...PERSONA_FEED.slice(6, 12),
  dufu,
  height,
  ...PERSONA_FEED.slice(12),
];
