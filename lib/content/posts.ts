import type { L, SocialPost } from "./content.types";

/**
 * Feed posts in the voice of a Moments page: short, opinionated, a little vain.
 * The comments are where the eras collide — a 4th-century-BCE teacher rating a
 * 19th-century general's arithmetic. Convert with `toPersonaPost(post, fact(id))`.
 */

const t = (zh: string, en: string): L => ({ zh, en });
const c = (authorId: SocialPost["personaId"], zh: string, en: string) => ({ authorId, body: t(zh, en) });

export const SOCIAL_POSTS: SocialPost[] = [
  /* ------------------------------------------------------------ CONFUCIUS */
  {
    id: "x-conf-two-answers",
    personaId: "confucius",
    time: t("今天 · 傍晚", "Today · evening"),
    scene: t("曲阜 · 杏坛", "Qufu · the apricot altar"),
    body: t(
      "子路和冉有今天问了同一个问题。我给了相反的答案。子路不服，冉有不说话。教了这么多年，我越来越确定：没有一张卷子能量出两个人。",
      "Zilu and Ran You asked me the same question today. I gave opposite answers. Zilu objected; Ran You said nothing. After all these years I am surer than ever: no single paper can measure two people.",
    ),
    factId: "conf-same-question",
    likes: 2340,
    comments: [
      c("napoleon", "同一份命令，同一个答案。这才叫纪律。", "One order, one answer. That is called discipline."),
      c("ada", "两个输入，两个输出。先生，您发明了函数。", "Two inputs, two outputs. Master, you have invented a function."),
    ],
  },
  {
    id: "x-conf-market-meat",
    personaId: "confucius",
    time: t("周 · 市集归来", "Week · back from the market"),
    body: t(
      "有人从市集给我捎来一条肉干。我道了谢，没收。——朱熹说我嫌它不干净。清代的人不同意。你们接着吵。",
      "Someone brought me a strip of dried meat from the market. I thanked him and did not take it. — Zhu Xi says I feared it was unclean. The Qing scholars disagreed. Do carry on arguing.",
    ),
    factId: "conf-takeout",
    likes: 1876,
    comments: [
      c("ibnbattuta", "在丹吉尔，我们会分着吃。", "In Tangier we would have shared it."),
      c("dufu", "荒年里，没人问干肉是哪来的。", "In a famine year, nobody asks where the dried meat came from."),
    ],
  },

  /* -------------------------------------------------------------- NAPOLEON */
  {
    id: "x-nap-louisiana",
    personaId: "napoleon",
    time: t("1803 · 圣克卢", "1803 · Saint-Cloud"),
    body: t(
      "1803年：签字。路易斯安那，一千五百万美元，每英亩不到三美分。有人说我亏了。公民，一块守不住的地，卖出去叫止损，不叫亏本。",
      "1803: signed. Louisiana, fifteen million dollars, under three cents an acre. Some say I was robbed. Citizen, selling land you cannot defend is called cutting your losses.",
    ),
    factId: "nap-louisiana",
    likes: 3120,
    comments: [
      c("ibnbattuta", "走了那么远，我可没买下一片大陆。", "All that travelling, and I never bought a continent."),
      c("ada", "按您的算法，止损失败于滑铁卢。", "By your arithmetic, the loss-cutting stopped at Waterloo."),
    ],
  },
  {
    id: "x-nap-lycee",
    personaId: "napoleon",
    time: t("1802年5月 · 签署法令后", "May 1802 · after signing the law"),
    body: t(
      "今天我签了创办 lycée 的法令。名字让人想到雅典的吕克昂学园。学校以学校命名：皇帝也得借一个好点子。",
      "Today I signed the law creating the lycées. The name recalls Aristotle’s Lyceum in Athens. A school named after another school: even an emperor must borrow an idea.",
    ),
    factId: "nap-lycee",
    likes: 1502,
    comments: [
      c("confucius", "我也边走边教。走了十四年。", "I taught while walking too. For fourteen years."),
      c("ada", "我母亲请的家教不走，只留习题。", "My mother's tutors did not walk. They set problems."),
    ],
  },

  /* ----------------------------------------------------------------- DU FU */
  {
    id: "x-dufu-peach",
    personaId: "dufu",
    time: t("上元元年 · 春前", "760 · before spring"),
    scene: t("成都 · 浣花村", "Chengdu · Huanhua Village"),
    body: t(
      "今天写诗讨一百根桃树苗，盼春前送到浣花村。另向韦二讨了绵竹，向何十一讨了桤木。盖房的钱是表弟送的。我这草堂，一半是诗换来的。",
      "Today I wrote to ask for a hundred peach saplings, hoping they reach Huanhua Village before spring. Also bamboo from Wei, alders from He. The building money came from a cousin. Half this cottage was paid for in poems.",
    ),
    factId: "dufu-seedlings",
    likes: 987,
    comments: [
      c("ibnbattuta", "在哪个国家，诗人可以这样盖房子？我要去。", "In which country can a poet build a house this way? I am going."),
      c("napoleon", "用诗换木头？我要给我的军队试试。", "Poems for timber? I should try that on my army."),
    ],
  },
  {
    id: "x-dufu-dream",
    personaId: "dufu",
    time: t("乾元二年 · 夜", "759 · night"),
    body: t(
      "又梦见李白。江南瘴重，他一直没有消息。“故人入我梦，明我长相忆。”——太白，回信。",
      "Dreamed of Li Bai again. The south is unhealthy and there is still no word of him. “My old friend enters my dream — he knows I remember him.” — Taibai, write back.",
    ),
    factId: "dufu-dream",
    likes: 4412,
    comments: [
      c("ada", "现存诗篇一边多一边少。先生，样本不完整，先别拿它给友情打分。", "More poems survive on one side. Master, the sample is incomplete; I would not score a friendship with it."),
      c("artisan", "线也是这样，一头紧，一头松。", "Thread is like that too — tight at one end, loose at the other."),
    ],
  },

  /* ------------------------------------------------------------ IBN BATTUTA */
  {
    id: "x-ibn-day-one",
    personaId: "ibnbattuta",
    time: t("1325年6月14日 · 丹吉尔", "14 June 1325 · Tangier"),
    body: t(
      "出发去麦加，一年就回。——1349年11月，丹吉尔。我回来了。中间的事，写成了书。",
      "Leaving for Mecca. Back within a year. — November 1349, Tangier. I am back. What happened in between became a book.",
    ),
    factId: "ibn-departure",
    likes: 6030,
    comments: [
      c("dufu", "我离家后，再没回去。", "I left home and never went back."),
      c("napoleon", "二十四年。流放都没这么久。", "Twenty-four years. Not even exile lasted that long."),
      c("ada", "请给我完整的路线图。要可核对的那种。", "I should like the complete itinerary. The verifiable kind."),
    ],
  },
  {
    id: "x-ibn-cowrie",
    personaId: "ibnbattuta",
    time: t("1343 · 马尔代夫", "1343 · the Maldives"),
    body: t(
      "这里的钱不用铸。退潮时去海边捡贝壳，埋进沙里，过几个月挖出来：肉烂了，壳就是钱。",
      "Here they do not mint money. At low tide you gather shells on the beach and bury them in the sand; dig them up months later and the flesh has rotted away — the shell is coin.",
    ),
    factId: "ibn-cowrie",
    likes: 2751,
    comments: [
      c("napoleon", "贝壳？我更喜欢金子。可见的金子。", "Shells? I prefer gold. Visible gold."),
      c("artisan", "我们用钱币，中间有个方孔，能串起来。", "We use coins with a square hole, so they can be strung."),
      c("ada", "贝壳的稀缺性由海决定。这是一种协议。", "A shell's scarcity is decided by the sea. That is a protocol."),
    ],
  },

  /* -------------------------------------------------------------------- ADA */
  {
    id: "x-ada-notes",
    personaId: "ada",
    time: t("1843年9月 · 伦敦", "September 1843 · London"),
    scene: t("书桌 · 第三稿", "The desk · third draft"),
    body: t(
      "翻译完一篇论文，顺手加了七条注记。注记是原文的三倍长。没有人抱怨。大概是因为没有人读到第四条。",
      "Finished translating a paper and added a few Notes in passing. The Notes are three times the length of the original. Nobody complained. Probably because nobody reached Note D.",
    ),
    factId: "ada-notes-length",
    likes: 1204,
    comments: [
      c("napoleon", "2281条。法典。", "2,281 articles. The Code."),
      c("ibnbattuta", "书记官替我写，所以我没有这个问题。", "A clerk wrote mine down, so I have never had this problem."),
      c("dufu", "写得长不难，写得短才难。", "Writing long is easy. Writing short is the art."),
    ],
  },
  {
    id: "x-ada-quagmire",
    personaId: "ada",
    time: t("1843年7月 · 深夜", "July 1843 · late at night"),
    body: t(
      "“泥潭与麻烦”——今天算伯努利数，算到想给巴贝奇先生写一封投诉信。写给所有被作业卡住的人：我也卡过。卡在一八四三年。",
      "“Quagmire & botheration” — today the Bernoulli numbers had me ready to write Mr Babbage a letter of complaint. To everyone stuck on a problem set: so was I. In 1843.",
    ),
    factId: "ada-quagmire",
    likes: 5310,
    comments: [
      c("dufu", "卡住的时候，去看看雨。", "When you are stuck, go and watch the rain."),
      c("confucius", "不愤不启，不悱不发。卡住，是快学会了。", "I do not open up a pupil who is not bursting with effort. Being stuck is the sign that learning is near."),
    ],
  },

  /* --------------------------------------------------------------- ARTISAN */
  {
    id: "x-artisan-fortynine",
    personaId: "artisan",
    time: t("冬 · 机房", "Winter · the weaving room"),
    body: t(
      "长沙的同行织了一件纱衣，四十九克。一整件。我们这儿的人听了，半天没人说话，然后有人说：她的经线一定理了整整一个月。",
      "Weavers in Changsha made a gauze robe of forty-nine grams. A whole robe. When we heard, nobody spoke for a while. Then someone said: she must have spent a month just on the warp.",
    ),
    factId: "weave-mawangdui",
    likes: 866,
    comments: [
      c("ada", "四十九克。请把它理解为一种极薄的存储介质。", "Forty-nine grams. Think of it as a very thin storage medium."),
      c("ibnbattuta", "我在中国见过能包住灯的薄布。也许就是它。", "In China I saw a cloth thin enough to wrap a lamp. Perhaps it was this."),
    ],
  },
  {
    id: "x-artisan-treadles",
    personaId: "artisan",
    time: t("秋 · 织机旁", "Autumn · beside the loom"),
    scene: t("成都 · 锦里", "Chengdu · the Brocade Ward"),
    body: t(
      "在我们这个想象的作坊里，织机上的活计要分工：投梭、踩蹑、提综。有人夸花纹，我让他先谢踩蹑的那个——她一整天没坐下。",
      "In our imagined workshop, we share the jobs: shuttle, treadles and heddles. A man praised the pattern today. I told him to thank the girl on the treadles first — she has not sat down all day.",
    ),
    factId: "weave-laoguanshan",
    likes: 1120,
    comments: [
      c("ada", "三个人分工，就是一台会呼吸的机器。", "Three people dividing labour — a machine that breathes."),
      c("napoleon", "给踩蹑的涨军饷。", "Give the girl on the treadles a raise."),
    ],
  },
];
