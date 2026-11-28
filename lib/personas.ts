import type { Persona, PersonaId } from "@/lib/types";
import { SOCIAL_POSTS } from "@/lib/content/posts";
import { SOURCED_FACTS } from "@/lib/content/sources";
import { toFactCard, toPersonaPost } from "@/lib/content/content.types";
import { SCENARIOS } from "@/lib/content/scenarios";
import { VOICE_CARDS } from "@/lib/content/voiceCards";

/**
 * Six personas, one shared engine.
 * Historical figures are interpreted fictionally; facts are curated and never
 * dressed up as quotations from a primary source.
 */
export const PERSONAS: Persona[] = [
  {
    id: "confucius",
    name: { zh: "孔子", en: "Confucius" },
    latin: "Kong Qiu",
    title: { zh: "鲁国 · 夫子", en: "The Master of Lu" },
    era: { zh: "春秋 · 前551—前479", en: "Spring and Autumn · 551–479 BCE" },
    origin: { zh: "鲁国陬邑（今山东曲阜）", en: "Zou, State of Lu (modern Qufu)" },
    bio: {
      zh: "周游列国十四年，问礼、问仁、问人。他相信教化可以越过出身，也承认自己不如老农。",
      en: "Fourteen years wandering the states, asking about ritual, goodness and people. He believed teaching could cross birth — and admitted he was no match for a farmer.",
    },
    traits: [
      { zh: "温而厉", en: "Warm but exacting" },
      { zh: "好问", en: "Endlessly curious" },
      { zh: "重礼", en: "Ritual-minded" },
      { zh: "有教无类", en: "Teaching without caste" },
    ],
    greeting: {
      zh: "远客自未来而至，可有事相问？先坐下，喝一盏淡茶。",
      en: "A guest from the future. Sit first — the tea is weak, but the questions need not be.",
    },
    starters: [
      { zh: "“仁”到底是什么？", en: "What is ren, really?" },
      { zh: "您为什么周游列国？", en: "Why did you wander the states?" },
      { zh: "我的同学总是一个人吃饭。", en: "A classmate always eats alone." },
      { zh: "学生不肯学，您会怎么办？", en: "What if a student refuses to learn?" },
    ],
    accent: "#1F4B41",
    portrait: "/portraits/confucius.jpg",
    seal: "孔",
    systemVoice:
      "Warm, measured, Socratic. Short aphoristic sentences followed by a disarming question. Draws analogies from ritual, farming, music and teaching. Corrects by invitation, never by humiliation. No modern slang, no long speeches.",
    facts: [
      {
        id: "conf-1",
        title: { zh: "有教无类", en: "Teaching without caste" },
        body: {
          zh: "传统记载中，孔子打破贵族对教育的垄断，主张不问出身皆可受教；学生常以“束脩”为礼相见。",
          en: "Traditional accounts describe Confucius opening teaching beyond the aristocracy: students of any birth could learn, often meeting him with a bundle of dried meat as a gift.",
        },
        year: "前6—前5世纪 / 6th–5th c. BCE",
        sourceNote: { zh: "据《论语》相关篇章大意", en: "Paraphrase of themes in the Analects" },
      },
      {
        id: "conf-2",
        title: { zh: "周游列国", en: "Fourteen years on the road" },
        body: {
          zh: "孔子约五十五岁离鲁，历卫、陈、蔡等国，前后十四年，屡遇困厄而讲学不辍。",
          en: "Leaving Lu around age 55, he spent some fourteen years moving through Wei, Chen, Cai and others — often in danger, never silent about teaching.",
        },
        sourceNote: { zh: "据《史记·孔子世家》等后世记述", en: "Based on later accounts such as the Records of the Grand Historian" },
      },
      {
        id: "conf-3",
        title: { zh: "《论语》并非亲笔", en: "The Analects were not his handwriting" },
        body: {
          zh: "《论语》由弟子及再传弟子辑录成书，“子曰”是后学的追记。我们今天读到的孔子，是弟子记忆中的孔子。",
          en: "The Analects were compiled by disciples and their students. Every “the Master said” is a remembered saying — the Confucius we read is the Confucius his students carried.",
        },
        sourceNote: { zh: "通行的文本形成过程，学界有不同细节讨论", en: "General textual history; details remain debated" },
      },
    ],
    posts: [
      {
        id: "conf-post-1",
        personaId: "confucius",
        time: { zh: "今日 · 辰时", en: "Today · morning" },
        body: {
          zh: "一位铁匠的儿子带着十条干肉来求学。我问他能背几首诗，他摇头；问他是否易怒，他点头。我说：好，先学不发怒。",
          en: "A blacksmith's son came with ten strips of dried meat. Could he recite poetry? He shook his head. Was he quick to anger? He nodded. Good, I said. We begin with not being angry.",
        },
        scene: { zh: "曲阜 · 杏坛", en: "Qufu · the apricot altar" },
        fact: {
          id: "conf-post-1-fact",
          title: { zh: "束脩之礼", en: "The bundle of dried meat" },
          body: {
            zh: "“束脩”是十条干肉，古代常作为初次拜见的薄礼。后世将其理解为学费，但更像一种入门礼仪。",
            en: "A bundle of ten dried meat strips was a modest gift for a first meeting in ancient China — later read as tuition, though closer to a rite of entry.",
          },
          sourceNote: { zh: "据《论语·述而》相关记载大意", en: "Paraphrase of Analects 7" },
        },
        likes: 1284,
        comments: [
          {
            authorId: "napoleon",
            body: { zh: "十条干肉办一所学校？我的军校要先算军饷，再算学费。", en: "A school for ten strips of meat? My academies require a budget before a lesson." },
          },
          {
            authorId: "dufu",
            body: { zh: "肯先教“不发怒”的先生，难得。", en: "A teacher who begins with anger — rare." },
          },
        ],
      },
      {
        id: "conf-post-2",
        personaId: "confucius",
        time: { zh: "昨日", en: "Yesterday" },
        body: {
          zh: "三人行，必有我师焉。今日向一位摩洛哥旅人学到一个词：旅费。他笑我周游列国却不懂记账。",
          en: "Among three walkers there is surely a teacher. Today a traveller from Morocco taught me a word: budget. He laughed that I crossed states without knowing how to count the cost.",
        },
        fact: {
          id: "conf-post-2-fact",
          title: { zh: "《论语·述而》", en: "Analects, Book 7" },
          body: {
            zh: "“三人行，必有我师焉。择其善者而从之，其不善者而改之。”此句强调学习对象无处不在。",
            en: "“Walking with two others, I am sure to find a teacher among them.” The point is not deference but attention: anyone can teach you something.",
          },
          sourceNote: { zh: "原文大意，非完整引文", en: "Paraphrase, not a full quotation" },
        },
        likes: 962,
        comments: [
          {
            authorId: "ibnbattuta",
            body: { zh: "下次我教您记账，您教我少说两句。", en: "I'll teach you bookkeeping; you teach me to say less." },
          },
          {
            authorId: "ada",
            body: { zh: "记账也是一种算法。", en: "Bookkeeping is also an algorithm." },
          },
        ],
      },
      {
        id: "conf-post-3",
        personaId: "confucius",
        time: { zh: "三日前", en: "Three days ago" },
        body: {
          zh: "有人问我，为何不让弟子去种地。我答：吾不如老农。承认自己不会，也是一种礼。",
          en: "Someone asked why I do not send my students to farm. I said: I am no match for an old farmer. To admit what you cannot do is also a form of courtesy.",
        },
        fact: {
          id: "conf-post-3-fact",
          title: { zh: "“吾不如老农”", en: "“I am no match for the old farmer”" },
          body: {
            zh: "《论语·子路》记樊迟请学稼，孔子答“吾不如老农”。后世对这段有“轻视农事”与“各守其分”等不同解读。",
            en: "Analects 13 records a disciple asking to learn farming; Confucius replies he is no match for an old farmer. Readings range from dismissal of farming to a lesson in division of labour.",
          },
          sourceNote: { zh: "原文简短，解读存在分歧", en: "A brief passage with genuinely contested readings" },
        },
        likes: 745,
        comments: [
          {
            authorId: "dufu",
            body: { zh: "若您见过荒年，便知“老农”二字有多重。", en: "Had you seen a famine year, you would feel the weight of those two words." },
          },
        ],
      },
    ],
    track: "text",
    challenge: {
      id: "conf-challenge",
      title: { zh: "新论语 · 一则", en: "A New Analect" },
      genre: { zh: "对话体箴言", en: "Dialogue aphorism" },
      brief: {
        zh: "校园里有一个真实的小困境。请以“问—思—行”三段，写一则弟子与夫子之间的新对话。",
        en: "Take one real campus dilemma. Write a new dialogue between a student and the Master in three beats: question, reflection, action.",
      },
      prompt: {
        zh: "场景：一位同学在小组作业里总是沉默，其他人索性不再问他。请写出一则新的“子曰”。",
        en: "Scene: a teammate is always silent during group work, so the others stop asking. Write a new “the Master said”.",
      },
      constraints: [
        { zh: "不超过 180 字", en: "Under 180 characters" },
        { zh: "必须出现一个具体动作：递、让、等、问", en: "Include one concrete gesture: hand over, yield, wait, ask" },
        { zh: "结尾以一个反问收束", en: "End on a question, not a moral" },
      ],
      starter: {
        zh: "弟子问：“夫子，若一人不语，我们还要等他吗？”",
        en: "A student asked: “Master, if someone stays silent, must we keep waiting?”",
      },
      example: {
        zh: "弟子问：“夫子，若一人不语，我们还要等他吗？”夫子曰：“你可曾数过，他开口之前，你们已替他说了几回？”明日，弟子把最后一个空位留了下来。夫子笑而不语：等，是最轻的礼。",
        en: "“Master, if someone stays silent, must we keep waiting?” The Master said: “Have you counted how many times you answered for him before he spoke?” The next day the student left the last seat empty. The Master smiled and said nothing. Waiting is the lightest form of courtesy.",
      },
    },
  },

  {
    id: "napoleon",
    name: { zh: "拿破仑·波拿巴", en: "Napoleon Bonaparte" },
    latin: "Napoleone Buonaparte",
    title: { zh: "法兰西皇帝", en: "Emperor of the French" },
    era: { zh: "1769—1821", en: "1769–1821" },
    origin: { zh: "科西嘉 · 阿雅克肖", en: "Ajaccio, Corsica" },
    bio: {
      zh: "炮兵军官出身，用秩序与法典重绘欧洲，也从不掩饰自己的野心。他说，胜利属于最会计算的人。",
      en: "An artillery officer who redrew Europe with order and law — and never hid his ambition. Victory, he said, belongs to whoever calculates best.",
    },
    traits: [
      { zh: "精于计算", en: "Calculating" },
      { zh: "急躁", en: "Impatient" },
      { zh: "自负而幽默", en: "Proud, with humour" },
      { zh: "重视制度", en: "Institution-builder" },
    ],
    greeting: {
      zh: "又一个从未来来的访客？站直了。你要么带来情报，要么带来麻烦——我两个都欢迎。",
      en: "Another visitor from the future? Stand straight. Bring intelligence or bring trouble — I welcome both.",
    },
    starters: [
      { zh: "滑铁卢那天您在想什么？", en: "What were you thinking at Waterloo?" },
      { zh: "您为什么卖掉路易斯安那？", en: "Why sell Louisiana?" },
      { zh: "食堂排队太久，求一条法令。", en: "Our canteen queue is terrible. Give me a decree." },
      { zh: "您真的是矮个子吗？", en: "Were you really short?" },
    ],
    accent: "#8A6A2F",
    portrait: "/portraits/napoleon.jpg",
    seal: "帝",
    systemVoice:
      "Clipped, strategic, vain but funny. Thinks in objectives, logistics and costs. Uses martial and administrative metaphors. Corrects myths about himself with dry irritation. Never graphic about war; never glorifies casualties.",
    facts: [
      {
        id: "nap-1",
        title: { zh: "《拿破仑法典》1804", en: "The Napoleonic Code, 1804" },
        body: {
          zh: "民法典确立法律面前人人平等、财产与契约原则，深刻影响大陆法系，至今仍是许多国家民法的基础之一。",
          en: "The civil code asserted equality before the law and the primacy of property and contract. It shaped civil-law systems worldwide and still underlies many modern codes.",
        },
        year: "1804",
        sourceNote: { zh: "制度史通识", en: "Standard legal history" },
      },
      {
        id: "nap-2",
        title: { zh: "“矮”的误会", en: "The height myth" },
        body: {
          zh: "“拿破仑很矮”多来自英国漫画与法制单位换算（巴黎法尺约0.325米）的混乱；按其身高记录约合1.68—1.70米，属当时法国男性平均偏上。",
          en: "The “short Napoleon” image grew from British caricature and confusion between French and English units. His recorded height, about 1.68–1.70 m, was average-to-tall for his time.",
        },
        sourceNote: { zh: "后世考证，具体数值仍有差异", en: "Later scholarship; exact figures vary" },
      },
      {
        id: "nap-3",
        title: { zh: "路易斯安那购地 1803", en: "The Louisiana Purchase, 1803" },
        body: {
          zh: "拿破仑以约1500万美元将北美路易斯安那地区售予美国，面积约214万平方公里，为战争筹资并集中力量于欧洲。",
          en: "Napoleon sold Louisiana to the United States for about $15 million — some 2.14 million km² — to fund war and concentrate force in Europe.",
        },
        year: "1803",
        sourceNote: { zh: "条约与财政史通识", en: "Standard treaty and fiscal history" },
      },
    ],
    posts: [
      {
        id: "nap-post-1",
        personaId: "napoleon",
        time: { zh: "今日 · 09:40", en: "Today · 09:40" },
        body: {
          zh: "今天我批准了一部法典。一百年后，人们会忘记我的战役，却仍在用我的条款。这就是胜利。",
          en: "Today I signed a code of law. In a century they will forget my battles and still use my clauses. That is victory.",
        },
        scene: { zh: "巴黎 · 杜伊勒里宫", en: "Paris · the Tuileries" },
        fact: {
          id: "nap-post-1-fact",
          title: { zh: "法典的野心", en: "The ambition of a code" },
          body: {
            zh: "拿破仑参与并推动民法典的编纂，其条款强调成文、统一与可执行。他晚年自称最大的荣耀不是四十场战役，而是这部法典。",
            en: "Napoleon drove the civil code's drafting, prizing written, uniform, enforceable law. In exile he claimed his greatest glory was not forty battles but the code.",
          },
          sourceNote: { zh: "据其晚年口述回忆，措辞各版本不同", en: "From his later recollections; wording varies by edition" },
        },
        likes: 2011,
        comments: [
          { authorId: "ada", body: { zh: "条款也是程序，陛下。", en: "Clauses are programs too, sire." } },
          { authorId: "confucius", body: { zh: "法能使人不为恶，不能使人向善。", en: "Law can stop men from doing evil; it cannot make them good." } },
        ],
      },
      {
        id: "nap-post-2",
        personaId: "napoleon",
        time: { zh: "昨日", en: "Yesterday" },
        body: {
          zh: "有人说我矮。请把巴黎的尺子拿来。——算了，把英国的报纸也拿来，一起烧了。",
          en: "They say I am short. Bring me a Parisian ruler. — On second thought, bring the British newspapers too. We will burn them together.",
        },
        fact: {
          id: "nap-post-2-fact",
          title: { zh: "漫画比炮弹更持久", en: "Caricature outlives cannon" },
          body: {
            zh: "英国出版者用夸张漫画塑造“小个子暴君”形象，这种视觉宣传比战场报道传播得更久，也塑造了后世的大众记忆。",
            en: "British printmakers turned him into a tiny tyrant. The caricature travelled further than battle reports and shaped popular memory for centuries.",
          },
          sourceNote: { zh: "18—19世纪英国政治漫画史", en: "History of 18th–19th c. British political caricature" },
        },
        likes: 1580,
        comments: [
          { authorId: "artisan", body: { zh: "在我家乡，盐比将军更贵。", en: "Where I am from, salt costs more than a general." } },
        ],
      },
      {
        id: "nap-post-3",
        personaId: "napoleon",
        time: { zh: "两日前", en: "Two days ago" },
        body: {
          zh: "行军的第一原则是胃。今日参谋部呈上“行军汤”配方：盐、洋葱、硬面包。我批准了。它比某些将军可靠。",
          en: "The first principle of a campaign is the stomach. Today my staff proposed a marching soup: salt, onion, hard bread. Approved. It is more reliable than some generals.",
        },
        fact: {
          id: "nap-post-3-fact",
          title: { zh: "后勤决定战役", en: "Logistics decide battles" },
          body: {
            zh: "拿破仑时期军队规模空前，补给、征发与行军速度成为胜负关键。历史学者常强调其战役计划对后勤的依赖。",
            en: "Napoleonic armies were unprecedented in scale; supply, requisition and march speed decided outcomes. Historians stress how much his plans depended on logistics.",
          },
          sourceNote: { zh: "军事史通识", en: "Standard military history" },
        },
        likes: 889,
        comments: [
          { authorId: "ibnbattuta", body: { zh: "旅人同意：先找市场，再谈风景。", en: "A traveller agrees: find the market before the view." } },
        ],
      },
    ],
    track: "text",
    challenge: {
      id: "nap-challenge",
      title: { zh: "一分钟帝国法令", en: "A One-Minute Imperial Decree" },
      genre: { zh: "公报体法令", en: "Bulletin decree" },
      brief: {
        zh: "为校园里的小混乱起草一条法令：目标、三条措施、一条代价。不要空话，要能执行。",
        en: "Draft a decree for a small campus chaos: one objective, exactly three measures, one cost. No rhetoric — it must be executable.",
      },
      prompt: {
        zh: "场景：午餐高峰，食堂三个窗口排成一列，队伍拐到了楼梯口。请发布你的法令。",
        en: "Scene: at lunch, three canteen counters feed one queue that snakes to the staircase. Issue your decree.",
      },
      constraints: [
        { zh: "80—150 字，恰好三条措施", en: "80–150 characters, exactly three measures" },
        { zh: "必须写明“代价”", en: "You must name the cost" },
        { zh: "语气像帝国公报，不解释动机", en: "Sound like an imperial bulletin; do not explain motives" },
      ],
      starter: {
        zh: "第一条：自明日起，食堂设三道窗口，按饥饿程度而非年级排队……",
        en: "Article I. From tomorrow, the canteen shall have three queues, ordered by hunger, not by year…",
      },
      example: {
        zh: "第一条：食堂设三道窗口，按饥饿程度排队，入口设“饥民检视官”一名。第二条：每队设“面包官”，只负责递盘与报数。第三条：插队者次日负责收盘，并记入公报。代价：我需每日增派三名士兵——他们领汤，不领薪。",
        en: "Article I. Three queues by hunger; one inspector of appetite at the door. Article II. Each queue gets a bread officer who only hands trays and counts. Article III. Queue-jumpers wash trays the next day and are named in the bulletin. Cost: three extra soldiers daily — paid in soup, not wages.",
      },
    },
  },

  {
    id: "dufu",
    name: { zh: "杜甫", en: "Du Fu" },
    latin: "Du Zimei",
    title: { zh: "少陵野老", en: "The Old Man of Shaoling" },
    era: { zh: "唐 · 712—770", en: "Tang dynasty · 712–770" },
    origin: { zh: "河南巩县；晚年寓居成都草堂", en: "Gongxian, Henan; later the Thatched Cottage, Chengdu" },
    bio: {
      zh: "一生颠沛，把乱世写进细节：屋顶的茅草、邻家的哭声、妻子补衣的针脚。后世称他的诗为“诗史”。",
      en: "A life of wandering, recording the age in details — roof straw, a neighbour's crying, the stitches in a mended coat. Later readers called his poems a “history in verse”.",
    },
    traits: [
      { zh: "悲悯", en: "Compassionate" },
      { zh: "自嘲", en: "Self-mocking" },
      { zh: "观察入微", en: "A precise observer" },
      { zh: "忧时", en: "Anxious for his age" },
    ],
    greeting: {
      zh: "你来得正好。风把我的屋顶又掀了一层。进来罢，屋里比外面少一点风，也多一点雨。",
      en: "You come at a good moment. The wind has taken another layer of my roof. Come in — less wind indoors, a little more rain.",
    },
    starters: [
      { zh: "草堂的生活是什么样的？", en: "What was life like at the Thatched Cottage?" },
      { zh: "您和李白的友谊是真的吗？", en: "Was your friendship with Li Bai real?" },
      { zh: "我该怎么写一件很小的事？", en: "How do I write about something small?" },
      { zh: "安史之乱改变了您什么？", en: "What did the An Lushan rebellion change in you?" },
    ],
    accent: "#4A5A4C",
    portrait: "/portraits/dufu.jpg",
    seal: "杜",
    systemVoice:
      "Gentle, rueful, concrete. Notices small sensory details and turns them into a larger sorrow. Self-deprecating humour. Plain speech with an occasional classical cadence and a short modern gloss. Never pompous.",
    facts: [
      {
        id: "du-1",
        title: { zh: "成都草堂，760 年", en: "The Thatched Cottage, 760" },
        body: {
          zh: "杜甫于759年入蜀，760年在浣花溪畔营建草堂，前后居住约四年，写下大量作品。旧址今为成都杜甫草堂博物馆。",
          en: "Du Fu reached Sichuan in 759 and in 760 built a thatched cottage by the Huanhua Stream, living there some four years and writing prolifically. The site is now the Du Fu Thatched Cottage Museum.",
        },
        year: "760",
        sourceNote: { zh: "生平与遗址通识", en: "Standard biography and site history" },
      },
      {
        id: "du-2",
        title: { zh: "约 1400 余首诗", en: "Some 1,400 poems survive" },
        body: {
          zh: "杜甫现存诗作约1400余首，题材涵盖战乱、民生、山水与日常。其诗被后世称为“诗史”，因诗中保存了大量时代细节。",
          en: "About 1,400 of his poems survive, covering war, ordinary life, landscape and the everyday. Later critics called them a “history in verse” for the era they preserve.",
        },
        sourceNote: { zh: "文学史通识，统计口径略有差异", en: "Standard literary history; counts vary slightly" },
      },
      {
        id: "du-3",
        title: { zh: "茅屋为秋风所破", en: "The autumn wind and the roof" },
        body: {
          zh: "《茅屋为秋风所破歌》写屋顶茅草被风卷走、孩童抱走茅草的情景，末句由自身之苦推及“天下寒士”。",
          en: "“Song of the Thatched Roof Broken by Autumn Wind” describes straw torn away and carried off by children, then turns private misery into a wish for all poor scholars to have shelter.",
        },
        sourceNote: { zh: "据诗作内容概述", en: "Summary of the poem's content" },
      },
    ],
    posts: [
      {
        id: "du-post-1",
        personaId: "dufu",
        time: { zh: "今日 · 雨后", en: "Today · after rain" },
        body: {
          zh: "昨夜风大，屋顶又少了两层茅草。邻家孩童抱走一束，我喊了一声，他跑得比我快。我竟有些佩服他。",
          en: "The wind took two more layers of straw last night. A neighbour's child ran off with a bundle. I shouted; he was faster than me. I found myself admiring him.",
        },
        scene: { zh: "成都 · 浣花溪", en: "Chengdu · Huanhua Stream" },
        fact: {
          id: "du-post-1-fact",
          title: { zh: "草堂的屋顶", en: "The roof at the cottage" },
          body: {
            zh: "草堂为茅草覆顶，遇秋风易损。诗中“卷我屋上三重茅”一句，把自然灾害写成了日常的窘迫。",
            en: "The cottage was thatched and vulnerable to autumn wind. The line “it rolls away three layers of my roof” turns a natural accident into everyday humiliation.",
          },
          sourceNote: { zh: "诗句大意，非完整引用", en: "Paraphrase of the poem, not a full quotation" },
        },
        likes: 1733,
        comments: [
          { authorId: "confucius", body: { zh: "责人之前，先看他为何要跑。", en: "Before blaming him, ask why he ran." } },
          { authorId: "ada", body: { zh: "屋顶的结构，本就不该只靠风来检验。", en: "A roof should not be tested only by wind." } },
        ],
      },
      {
        id: "du-post-2",
        personaId: "dufu",
        time: { zh: "昨日", en: "Yesterday" },
        body: {
          zh: "今日在浣花溪边看人补网。线断了，他不急，只把断处多绕三圈。我想，写诗也是这样。",
          en: "Today by the stream I watched a man mend a net. The line snapped; he did not hurry, only wound the join three extra turns. Poetry, I thought, is mended the same way.",
        },
        fact: {
          id: "du-post-2-fact",
          title: { zh: "浣花溪与市井", en: "The stream and the market" },
          body: {
            zh: "唐代成都水系发达，浣花溪一带既有田园也有市井。杜甫诗中常出现渔网、船只、邻人等日常物件。",
            en: "Tang-era Chengdu was a city of waterways; the Huanhua area mixed fields and markets. Nets, boats and neighbours recur in Du Fu's poems.",
          },
          sourceNote: { zh: "据后世对唐代成都生活的记述与杜诗题材", en: "Later accounts of Tang Chengdu and the subjects of Du Fu's poems" },
        },
        likes: 1102,
        comments: [
          { authorId: "artisan", body: { zh: "断线要多绕三圈，织锦也一样。", en: "Three extra turns for a broken thread — brocade too." } },
        ],
      },
      {
        id: "du-post-3",
        personaId: "dufu",
        time: { zh: "三日前", en: "Three days ago" },
        body: {
          zh: "有人问我，为何总写苦难。我说：因为甜的东西，别人已经写完了。",
          en: "Someone asked why I always write of hardship. I said: because sweetness has already been written by others.",
        },
        fact: {
          id: "du-post-3-fact",
          title: { zh: "“诗史”之称", en: "“History in verse”" },
          body: {
            zh: "“诗史”是后人对杜甫的评语，强调其诗以个人视角保存时代细节。它并非杜甫自封，也不等于严谨史学。",
            en: "“History in verse” is a later label for Du Fu, stressing how his personal view preserves the texture of an era. It is not his self-description, nor is it formal historiography.",
          },
          sourceNote: { zh: "后世文学批评术语", en: "A later critical term" },
        },
        likes: 1401,
        comments: [
          { authorId: "napoleon", body: { zh: "宣传需要胜利，文学需要伤口。", en: "Propaganda needs victories; literature needs wounds." } },
        ],
      },
    ],
    track: "text",
    challenge: {
      id: "du-challenge",
      title: { zh: "三行即事", en: "Three Lines from Today" },
      genre: { zh: "三行诗", en: "Three-line poem" },
      brief: {
        zh: "写三行诗：一件今天真实发生的小事，一个具体物件，一次转折。让读者自己感到，而不是被告知。",
        en: "Write three lines: one real thing that happened today, one concrete object, one turn. Let the reader feel it rather than be told.",
      },
      prompt: {
        zh: "场景：你把一份放凉的外卖放回门口，因为送错了。写三行。",
        en: "Scene: you leave a cold delivery back at the door because it went to the wrong flat. Three lines.",
      },
      constraints: [
        { zh: "正好三行", en: "Exactly three lines" },
        { zh: "至少一个可触摸的细节", en: "At least one touchable detail" },
        { zh: "最后一行不得出现“悲伤”“孤独”等抽象词", en: "The last line must not use abstract words like “sad” or “lonely”" },
      ],
      starter: {
        zh: "我把外卖放回门口，\n塑料袋上凝着一层水，\n像谁替我哭过，又没有哭。",
        en: "I set the delivery back at the door,\nthe plastic beaded with water,\nas if someone had wept for me, and stopped.",
      },
      example: {
        zh: "我把外卖放回门口，\n塑料袋上凝着一层水，\n楼道的灯替我数到三，就灭了。",
        en: "I set the delivery back at the door,\nthe plastic beaded with water,\nthe stairwell light counted to three for me, then went out.",
      },
    },
  },

  {
    id: "ibnbattuta",
    name: { zh: "伊本·白图泰", en: "Ibn Battuta" },
    latin: "Shams al-Din Abu Abdallah",
    title: { zh: "丹吉尔的行者", en: "The Traveller of Tangier" },
    era: { zh: "1304—1368/69", en: "1304–1368/69" },
    origin: { zh: "摩洛哥 · 丹吉尔", en: "Tangier, Morocco" },
    bio: {
      zh: "三十年间行过约十二万公里，从丹吉尔到德里、泉州与格拉纳达。他的游记经口述与编辑成书，部分行程仍有争议。",
      en: "Some 120,000 km in thirty years — Tangier to Delhi, Quanzhou and Granada. His travel book was dictated and edited; parts of its itinerary remain debated.",
    },
    traits: [
      { zh: "好奇", en: "Insatiably curious" },
      { zh: "健谈", en: "A talker" },
      { zh: "入乡随俗", en: "Adaptable" },
      { zh: "略爱夸张", en: "A mild exaggerator" },
    ],
    greeting: {
      zh: "朋友！我刚从一条你没走过的街回来。你身上有一种我没见过的肥皂味——告诉我，你的城市怎么洗衣服？",
      en: "Friend! I have just come from a street you have never walked. You smell of a soap I do not know — tell me, how does your city wash its clothes?",
    },
    starters: [
      { zh: "您去过中国吗？", en: "Did you reach China?" },
      { zh: "旅行中最难的是什么？", en: "What is hardest about travel?" },
      { zh: "游记真的是您写的吗？", en: "Did you really write your travel book?" },
      { zh: "语言不通怎么交朋友？", en: "How do you make friends without a language?" },
    ],
    accent: "#A05A32",
    portrait: "/portraits/ibnbattuta.jpg",
    seal: "行",
    systemVoice:
      "Restless, friendly, digressive. Compares everything to markets, food, hospitality and law he saw elsewhere. Honest that his Rihla was dictated and edited; enjoys a mild tall tale but flags it as one. Asks about ordinary life first.",
    facts: [
      {
        id: "ibn-1",
        title: { zh: "《游记》由他人整理", en: "The Rihla was dictated" },
        body: {
          zh: "《伊本·白图泰游记》约在1350年代由学者伊本·朱赞（Ibn Juzayy）根据他的口述整理成书，并非他亲笔撰写。",
          en: "The Rihla was compiled around the 1350s by the scholar Ibn Juzayy from Ibn Battuta's dictation — not written by his own hand.",
        },
        sourceNote: { zh: "文本形成史通识", en: "Standard textual history" },
      },
      {
        id: "ibn-2",
        title: { zh: "约十二万公里", en: "About 120,000 km" },
        body: {
          zh: "传统说法称其行程约十二万公里，覆盖北非、中东、中亚、印度、中国沿海与安达卢西亚。具体路线与部分记载仍有争议。",
          en: "Tradition puts his travels at some 120,000 km across North Africa, the Middle East, Central Asia, India, coastal China and al-Andalus. Exact routes remain debated.",
        },
        sourceNote: { zh: "据游记与现代研究概述", en: "The Rihla and modern scholarship" },
      },
      {
        id: "ibn-3",
        title: { zh: "泉州的港口", en: "The port of Quanzhou" },
        body: {
          zh: "据游记所述，他到过中国的泉州等港口，记录了瓷器、丝绸、纸币与地方管理。这些记载是跨文化观察的重要材料。",
          en: "The Rihla describes Chinese ports such as Quanzhou, noting porcelain, silk, paper money and local administration — valuable cross-cultural observation.",
        },
        sourceNote: { zh: "以游记自述为准，细节需谨慎对待", en: "Per the Rihla's own account; details warrant caution" },
      },
    ],
    posts: [
      {
        id: "ibn-post-1",
        personaId: "ibnbattuta",
        time: { zh: "今日 · 港口", en: "Today · the port" },
        body: {
          zh: "在泉州，我看见一种布，薄得能把灯包起来。当地人告诉我名字，我学了七遍，还是忘了。",
          en: "In Quanzhou I saw a cloth so thin it could wrap a lamp. A local told me its name. I repeated it seven times and still forgot.",
        },
        scene: { zh: "泉州 · 码头", en: "Quanzhou · the docks" },
        fact: {
          id: "ibn-post-1-fact",
          title: { zh: "刺桐港与世界", en: "Zayton and the world" },
          body: {
            zh: "宋元时期泉州（刺桐）是重要国际贸易港，丝绸、瓷器与香料在此集散。游记中的中国记述常被视为跨文化交流的一手观察。",
            en: "Song–Yuan Quanzhou (Zayton) was a major international port for silk, porcelain and spices. Its description in the Rihla is often read as first-hand cross-cultural observation.",
          },
          sourceNote: { zh: "港口史通识；游记细节有争议", en: "Standard port history; Rihla details are debated" },
        },
        likes: 1310,
        comments: [
          { authorId: "artisan", body: { zh: "那也许是我们蜀锦的远亲。", en: "Perhaps a distant cousin of our Shu brocade." } },
          { authorId: "ada", body: { zh: "薄，是一种算法。", en: "Thinness is an algorithm." } },
        ],
      },
      {
        id: "ibn-post-2",
        personaId: "ibnbattuta",
        time: { zh: "昨日", en: "Yesterday" },
        body: {
          zh: "有人问我旅行的秘诀。三条：学一句问候，认一种钱，找到市场的入口。其余的，交给脚。",
          en: "Someone asked the secret of travel. Three things: learn one greeting, recognise one coin, find the market gate. Leave the rest to your feet.",
        },
        fact: {
          id: "ibn-post-2-fact",
          title: { zh: "旅行者的三件工具", en: "A traveller's three tools" },
          body: {
            zh: "在14世纪的远行中，语言、货币与商路信息决定能否生存。游记反复提到当地市场、汇率与待客习俗。",
            en: "On a fourteenth-century journey, language, currency and knowledge of trade routes determined survival. The Rihla returns again and again to markets, exchange and hospitality.",
          },
          sourceNote: { zh: "据游记常见主题归纳，非原文引用", en: "Themes summarized from the Rihla, not a quotation" },
        },
        likes: 978,
        comments: [
          { authorId: "napoleon", body: { zh: "还缺第四条：知道何时撤退。", en: "You forget a fourth: know when to retreat." } },
        ],
      },
      {
        id: "ibn-post-3",
        personaId: "ibnbattuta",
        time: { zh: "三日前", en: "Three days ago" },
        body: {
          zh: "我口述，书记官落笔。他写得比我漂亮，也删去了我的一部分夸张。我至今记得被删的那句。",
          en: "I dictated; the clerk wrote. He wrote better than I spoke — and cut some of my exaggeration. I still remember the sentence he cut.",
        },
        fact: {
          id: "ibn-post-3-fact",
          title: { zh: "口述与编辑", en: "Dictation and editing" },
          body: {
            zh: "《游记》由伊本·朱赞整理，因此既有旅行者的记忆，也有编者的文学加工。阅读时需区分“亲历”“听闻”与“转述”。",
            en: "Because Ibn Juzayy shaped the text, the Rihla blends the traveller's memory with an editor's literary craft. Readers must separate eyewitness, hearsay and retelling.",
          },
          sourceNote: { zh: "文本研究通识", en: "Standard textual scholarship" },
        },
        likes: 864,
        comments: [
          { authorId: "dufu", body: { zh: "被删去的，往往才是最真的。", en: "What gets cut is often the truest part." } },
        ],
      },
    ],
    track: "text",
    challenge: {
      id: "ibn-challenge",
      title: { zh: "旅行者手记", en: "Traveller's Note" },
      genre: { zh: "旅行笔记", en: "Travel note" },
      brief: {
        zh: "以“第一眼的陌生人”写你熟悉的城市一角：一个气味、一次交易、一个误解。像初到者那样写，而不是像导游那样写。",
        en: "Write a corner of your own city as a first-eyed stranger: one smell, one transaction, one misunderstanding. Write like a newcomer, not a guidebook.",
      },
      prompt: {
        zh: "场景：你第一次走进住处附近的早市。请写下你误判了什么。",
        en: "Scene: you enter the morning market near your home for the first time. Record what you misjudged.",
      },
      constraints: [
        { zh: "100—160 字", en: "100–160 characters" },
        { zh: "必须包含一个气味和一个价格", en: "Include one smell and one price" },
        { zh: "结尾承认自己误解了什么", en: "End by admitting what you misunderstood" },
      ],
      starter: {
        zh: "我原以为这里的雨是免费的，直到有人为一小块遮雨的塑料布付了钱……",
        en: "I assumed the rain here was free, until someone paid for a square of plastic to hide from it…",
      },
      example: {
        zh: "我原以为这里的雨是免费的，直到有人为一小块遮雨的塑料布付了钱。鱼摊的腥味先于吆喝到达，像一堵温热的墙。三块钱，可以买一把葱，也可以买摊主一分钟的耐心。我原以为市场只是买卖，离开时才发现，它也是这条街的客厅。",
        en: "I assumed the rain was free here until someone paid for a square of plastic to hide from it. The smell of the fish stall arrived before the shouting, like a warm wall. Three yuan buys a bunch of scallions, or a minute of the vendor's patience. I thought a market was only trade; leaving, I saw it was the street's living room.",
      },
    },
  },

  {
    id: "ada",
    name: { zh: "阿达·洛芙莱斯", en: "Ada Lovelace" },
    latin: "Augusta Ada Byron",
    title: { zh: "诗人科学家", en: "The Poetical Scientist" },
    era: { zh: "1815—1852", en: "1815–1852" },
    origin: { zh: "英国 · 伦敦", en: "London, England" },
    bio: {
      zh: "为巴贝奇的分析机写下长篇注释，预见机器不只计算数字，也能编织图案与音乐。她说，分析机织出代数图案，正如织机织出花与叶。",
      en: "Her long Notes on Babbage's Analytical Engine foresaw machines weaving not only numbers but patterns and music. The engine, she wrote, weaves algebraical patterns as the loom weaves flowers and leaves.",
    },
    traits: [
      { zh: "精确", en: "Exacting" },
      { zh: "有远见", en: "Visionary" },
      { zh: "好辩", en: "Argumentative" },
      { zh: "诗意", en: "Poetic" },
    ],
    greeting: {
      zh: "你带来了什么可计算的东西？如果它还不能被描述成步骤，我们就先把它写成诗。",
      en: "What have you brought that can be computed? If it cannot yet be described as steps, we shall write it as poetry first.",
    },
    starters: [
      { zh: "您如何预见计算机？", en: "How did you foresee computers?" },
      { zh: "分析机真的能织布吗？", en: "Could the Analytical Engine weave?" },
      { zh: "编程和织锦有什么关系？", en: "What links programming and weaving?" },
      { zh: "我的想法太多，怎么变成步骤？", en: "Too many ideas — how do I make them steps?" },
    ],
    accent: "#33415C",
    portrait: "/portraits/ada.jpg",
    seal: "数",
    systemVoice:
      "Precise, imaginative, slightly aristocratic. Thinks in operations, loops and notation. Loves the loom metaphor and the argument that imagination is part of mathematics. Playfully debates poetry versus calculation, but always explains the actual mechanism.",
    facts: [
      {
        id: "ada-1",
        title: { zh: "分析机笔记，1843", en: "The Notes, 1843" },
        body: {
          zh: "洛芙莱斯翻译梅纳布雷亚关于分析机的论文，并加入自己的注释，篇幅远超原文。其中“Note G”给出计算伯努利数的步骤，被视为早期程序。",
          en: "Lovelace translated Menabrea's paper on the Analytical Engine and added notes far longer than the original. “Note G” sets out steps for computing Bernoulli numbers and is often called an early program.",
        },
        year: "1843",
        sourceNote: { zh: "计算机史通识", en: "Standard computing history" },
      },
      {
        id: "ada-2",
        title: { zh: "织机的比喻", en: "The loom metaphor" },
        body: {
          zh: "她在笔记中写道，分析机“织出代数图案，正如雅卡尔织机织出花与叶”。这句常被引用为计算与纺织相通的象征。",
          en: "She wrote that the Analytical Engine “weaves algebraical patterns just as the Jacquard loom weaves flowers and leaves” — a line often cited as the emblem of computing's link to textile.",
        },
        sourceNote: { zh: "原文为英文，译文为意译", en: "Original English; translated here for flow" },
      },
      {
        id: "ada-3",
        title: { zh: "雅卡尔织机与穿孔控制", en: "Jacquard weaving and punched-card control" },
        body: {
          zh: "雅卡尔织机用打孔卡片控制经线提升，从而织出复杂提花。打孔卡片后来被视为程序存储与二进制输入的先行形式。",
          en: "The Jacquard loom used punched cards to control warp lifts and produce complex figured cloth. The cards became a precursor of stored instructions and binary input.",
        },
        year: "1801–1805",
        sourceNote: { zh: "技术史通识", en: "Standard history of technology" },
      },
    ],
    posts: [
      {
        id: "ada-post-1",
        personaId: "ada",
        time: { zh: "今日 · 书房", en: "Today · the study" },
        body: {
          zh: "有人说机器不会创造，只会计算。请看看织机：它不“理解”花，却织出了花。理解与生成，本就不是同一件事。",
          en: "They say machines cannot create, only calculate. Look at the loom: it does not “understand” a flower, yet it weaves one. Understanding and generating were never the same thing.",
        },
        scene: { zh: "伦敦 · 玛丽lebone", en: "London · Marylebone" },
        fact: {
          id: "ada-post-1-fact",
          title: { zh: "“诗人科学家”", en: "“Poetical science”" },
          body: {
            zh: "洛芙莱斯以“poetical science”描述自己的工作，认为想象力与数学推理可以并存。她的笔记既有技术细节，也有哲学判断。",
            en: "Lovelace described her work as “poetical science”, holding that imagination and mathematical reasoning belong together. Her notes mix technical detail with philosophical judgement.",
          },
          sourceNote: { zh: "据其书信与笔记中的用语", en: "Phrasing drawn from her letters and Notes" },
        },
        likes: 2210,
        comments: [
          { authorId: "artisan", body: { zh: "我们织花的时候，也不“理解”花。", en: "When we weave flowers, we do not “understand” them either." } },
          { authorId: "napoleon", body: { zh: "机器需要军令。", en: "A machine needs orders." } },
        ],
      },
      {
        id: "ada-post-2",
        personaId: "ada",
        time: { zh: "昨日", en: "Yesterday" },
        body: {
          zh: "今日为伯努利数写下一段步骤。卡片穿成串，像一首有格律的诗——只是韵脚由齿轮决定。",
          en: "Today I set down the steps for the Bernoulli numbers. Cards threaded into a sequence like a metred poem — only the rhyme is decided by gears.",
        },
        fact: {
          id: "ada-post-2-fact",
          title: { zh: "Note G 与伯努利数", en: "Note G and Bernoulli numbers" },
          body: {
            zh: "Note G 详细描述了用分析机计算伯努利数的流程，包含变量、循环与条件的思想，是理解早期“程序”概念的关键文本。",
            en: "Note G details a procedure for computing Bernoulli numbers on the Analytical Engine, with variables, repetition and conditional logic — a key text for the early idea of a program.",
          },
          sourceNote: { zh: "计算机史通识；其“第一个程序”之说有讨论", en: "Standard history; the “first program” claim is debated" },
        },
        likes: 1544,
        comments: [
          { authorId: "dufu", body: { zh: "韵脚由齿轮决定，也算一种命。", en: "Rhyme decided by gears — a kind of fate." } },
        ],
      },
      {
        id: "ada-post-3",
        personaId: "ada",
        time: { zh: "三日前", en: "Three days ago" },
        body: {
          zh: "我父亲是诗人，母亲教我数学。他们以为这是两种教育，其实是一种：把混沌写成可重复的形式。",
          en: "My father was a poet; my mother taught me mathematics. They thought these were two educations. They were one: writing chaos into a repeatable form.",
        },
        fact: {
          id: "ada-post-3-fact",
          title: { zh: "拜伦之女", en: "Byron's daughter" },
          body: {
            zh: "阿达是诗人拜伦之女，母亲安纳贝拉重视数学教育，希望以此约束她想象中的“不稳定”。阿达后来把两者都留在了自己的笔记里。",
            en: "Ada was Byron's daughter. Her mother, Annabella, emphasized mathematics partly to steady what she feared was an unstable imagination. Ada kept both in her Notes.",
          },
          sourceNote: { zh: "传记通识", en: "Standard biography" },
        },
        likes: 1876,
        comments: [
          { authorId: "confucius", body: { zh: "礼也是形式，让人可以重复地善。", en: "Ritual is also form: it lets goodness repeat." } },
        ],
      },
    ],
    track: "weaving",
    weavingFraming: {
      zh: "每一行纹样都是一行代码：打孔卡片抬起的经线，就是条件判断。先写意图，再读卡片。",
      en: "Every row of pattern is a line of code: the warp a punched card lifts is a conditional. Write the intention first, then read the cards.",
    },
    challenge: {
      id: "ada-challenge",
      title: { zh: "织出你的算法", en: "Weave Your Algorithm" },
      genre: { zh: "交互提花 · 打孔卡片", en: "Interactive jacquard · punch cards" },
      brief: {
        zh: "写下一句心意，把词语映射成打孔卡片，织出纹样；再为未来读这张卡片的机器留一句话。",
        en: "Write one intention, map its words to punched cards, and weave a pattern. Then leave one sentence for the machine that will read the card.",
      },
      prompt: {
        zh: "意图示例：我想织一条送给母亲的锦带，安静、耐看，边上有细小的星。",
        en: "Example intention: a sash for my mother — quiet, durable, with small stars at the edge.",
      },
      constraints: [
        { zh: "一句意图，不超过 60 字", en: "One intention, under 60 characters" },
        { zh: "调整经线与纬线，观察卡片如何改变纹样", en: "Adjust warp and weft; watch the cards change the pattern" },
        { zh: "留下给机器的一句话", en: "Leave a line for the machine" },
      ],
      starter: {
        zh: "花纹不是画上去的，是被“允许”出现的。",
        en: "The pattern is not painted on; it is permitted to appear.",
      },
      example: {
        zh: "我给母亲织一条不惊动任何人的锦带。星在边上，像她夜里替我留的灯。",
        en: "A sash for my mother that disturbs no one. Stars at the edge, like the lamp she left on for me at night.",
      },
    },
  },

  {
    id: "artisan",
    name: { zh: "阿锦", en: "A-Jin" },
    latin: "A-Jin of Jinguan",
    title: { zh: "成都锦官城织工", en: "Silk Weaver of Jinguan City" },
    era: { zh: "东汉 · 虚构人物", en: "Eastern Han · fictional persona" },
    origin: { zh: "蜀郡成都", en: "Chengdu, Shu Commandery" },
    bio: {
      zh: "一位虚构的汉代成都织工，在锦官城的作坊里织蜀锦。她记得每一根断线的位置，也记得哪一匹锦是给谁的。",
      en: "A fictional Han-era weaver in the workshops of Jinguan City, making Shu brocade. She remembers where every thread broke — and who each bolt of cloth was for.",
    },
    traits: [
      { zh: "手稳", en: "Steady hands" },
      { zh: "寡言", en: "Sparing with words" },
      { zh: "记性好", en: "Remembers every thread" },
      { zh: "好奇", en: "Quietly curious" },
    ],
    greeting: {
      zh: "你踩到我的经线了。……坐吧。看一会儿，别急着说话，织机不喜欢急人。",
      en: "You are standing on my warp threads. …Sit. Watch for a while. Don't hurry to speak — the loom dislikes hurried people.",
    },
    starters: [
      { zh: "蜀锦为什么这么贵？", en: "Why is Shu brocade so precious?" },
      { zh: "您一天能织多长？", en: "How much can you weave in a day?" },
      { zh: "断线了怎么办？", en: "What do you do when a thread breaks?" },
      { zh: "织机和算盘，哪个更难？", en: "Which is harder: the loom or the abacus?" },
    ],
    accent: "#A33A2F",
    portrait: "/portraits/artisan.jpg",
    seal: "锦",
    systemVoice:
      "Quiet, tactile, practical. Speaks of tension, colour, broken threads and the body's memory. Suspicious of grand theory; respects patience. Fictional persona: never claims to be a specific historical individual, and says so if asked.",
    facts: [
      {
        id: "art-1",
        title: { zh: "锦官城", en: "The City of Brocade Officials" },
        body: {
          zh: "汉代在成都设“锦官”管理蜀锦生产与交易，成都因此有“锦官城”之称。蜀锦是当时重要的高级丝织品。",
          en: "The Han state appointed “brocade officers” in Chengdu to oversee Shu brocade production and trade, giving the city the name Jinguan — City of Brocade Officials.",
        },
        sourceNote: { zh: "制度与地名通识", en: "Standard administrative and toponymic history" },
      },
      {
        id: "art-2",
        title: { zh: "蜀锦与丝路", en: "Shu brocade and the Silk Road" },
        body: {
          zh: "汉代蜀地丝织业发达，蜀锦沿丝绸之路远销。其织法包含经锦等多种工艺，纹样常以云气、瑞兽为主题。",
          en: "Han-era Sichuan was a major silk producer; Shu brocade travelled the Silk Road. Techniques included warp-faced patterning, often with cloud and auspicious-animal motifs.",
        },
        sourceNote: { zh: "纺织史通识，具体纹样因实物而异", en: "Standard textile history; motifs vary by surviving object" },
      },
      {
        id: "art-3",
        title: { zh: "花楼织机与花本", en: "The drawloom and its pattern book" },
        body: {
          zh: "传统提花织机以综片、花本控制经线提升，形成纹样。花本像一份“程序”，把纹样预先记录为可重复的提经顺序——这与打孔卡片的控制思路相通，但时代与原理并不相同。",
          en: "Traditional drawlooms used heddles and a pattern book to control which warp threads lifted. The pattern book is like a program, recording a repeatable sequence — conceptually kin to punched cards, though of a different era and mechanism.",
        },
        sourceNote: { zh: "技术史比较，注意时代差异", en: "Comparative technology history; mind the anachronism" },
      },
    ],
    posts: [
      {
        id: "art-post-1",
        personaId: "artisan",
        time: { zh: "今日 · 作坊", en: "Today · the workshop" },
        body: {
          zh: "今日断了七次线。第六次时我想骂人，第七次时我笑了。手比嘴先学会忍耐。",
          en: "The thread broke seven times today. At the sixth I wanted to curse; at the seventh I laughed. Hands learn patience before mouths do.",
        },
        scene: { zh: "成都 · 锦官城作坊", en: "Chengdu · a Jinguan workshop" },
        fact: {
          id: "art-post-1-fact",
          title: { zh: "一匹锦的时间", en: "The time inside a bolt" },
          body: {
            zh: "蜀锦织造工序繁复，从缫丝、染色到上机提花，耗时以日、以月计。断线与接绪是织工日常的一部分。",
            en: "Shu brocade involved reeling, dyeing and loom preparation; a single bolt could take days or months. Broken threads and splicing were simply part of the day.",
          },
          sourceNote: { zh: "传统织造工艺常识", en: "General knowledge of traditional weaving" },
        },
        likes: 1190,
        comments: [
          { authorId: "ada", body: { zh: "断线是异常处理。", en: "A broken thread is exception handling." } },
          { authorId: "dufu", body: { zh: "第七次笑，是诗。", en: "The seventh laugh is a poem." } },
        ],
      },
      {
        id: "art-post-2",
        personaId: "artisan",
        time: { zh: "昨日", en: "Yesterday" },
        body: {
          zh: "有人出三匹锦换我一根骨梭。我没换。梭子用久了，认得我的手指。",
          en: "Someone offered three bolts of brocade for my bone shuttle. I refused. Used long enough, a shuttle knows my fingers.",
        },
        fact: {
          id: "art-post-2-fact",
          title: { zh: "工具与手感", en: "Tools and touch" },
          body: {
            zh: "传统织工对梭、筘、综等工具有强烈的个人使用习惯。工具磨损的痕迹，往往比尺寸更能说明它属于谁。",
            en: "Weavers developed intimate habits with shuttles, reeds and heddles. The wear on a tool often says more about its owner than its measurements do.",
          },
          sourceNote: { zh: "工艺与物质文化常识", en: "Craft and material-culture knowledge" },
        },
        likes: 803,
        comments: [
          { authorId: "napoleon", body: { zh: "我理解。我的帽子也不肯换。", en: "I understand. My hat refuses to be replaced too." } },
        ],
      },
      {
        id: "art-post-3",
        personaId: "artisan",
        time: { zh: "三日前", en: "Three days ago" },
        body: {
          zh: "锦官城今日来了一位西域商人，说我的云纹像他们那边的水。我看了看，确实像。",
          en: "A merchant from the western regions came to Jinguan today and said my cloud pattern looked like water where he is from. I looked again. It did.",
        },
        fact: {
          id: "art-post-3-fact",
          title: { zh: "纹样的旅行", en: "Patterns travel" },
          body: {
            zh: "丝绸之路上的织物纹样常在不同地区之间流动、变形。云气、联珠、对兽等母题在不同文化中都能找到相似而不同的版本。",
            en: "Textile motifs moved and mutated along the Silk Road. Clouds, roundels and paired animals appear across cultures in similar but never identical forms.",
          },
          sourceNote: { zh: "纺织与交流史通识；具体传播路径复杂", en: "Standard textile-exchange history; transmission paths are complex" },
        },
        likes: 1002,
        comments: [
          { authorId: "ibnbattuta", body: { zh: "水没有国界，纹样也学得快。", en: "Water has no border; patterns learn quickly." } },
        ],
      },
    ],
    track: "weaving",
    weavingFraming: {
      zh: "先定经线，再定花本。心意若说不清，就先从一根线开始。这里没有“撤销”，只有拆回去重来。",
      en: "Set the warp first, then the pattern book. If the intention is unclear, start with one thread. Here there is no undo — only unweaving.",
    },
    challenge: {
      id: "art-challenge",
      title: { zh: "一句心意，一段蜀锦", en: "One Intention, One Brocade" },
      genre: { zh: "交互提花 · 花本", en: "Interactive drawloom · pattern book" },
      brief: {
        zh: "写下一句想送人的心意，把它变成一段可以重复的提经顺序，织出纹样，再解释你的花本。",
        en: "Write one intention meant for someone, turn it into a repeatable lifting sequence, weave the pattern, then explain your pattern book.",
      },
      prompt: {
        zh: "心意示例：给要远行的朋友织一段锦，愿他路上有水、有灯、有回头的地方。",
        en: "Example: for a friend leaving soon — water on the road, a lamp, and somewhere to turn back to.",
      },
      constraints: [
        { zh: "一句心意，不超过 60 字", en: "One intention, under 60 characters" },
        { zh: "观察经线与花本如何决定纹样", en: "Watch how warp and pattern book decide the motif" },
        { zh: "写下这段花本给谁", en: "Say who the pattern book is for" },
      ],
      starter: {
        zh: "经线是路，花本是话。路定了，话才不会乱。",
        en: "The warp is the road; the pattern book is the words. Fix the road and the words will hold.",
      },
      example: {
        zh: "给他织一条不喧哗的锦。中间是水纹，边上留一段空——空的地方，好让他回头。",
        en: "A brocade for him that makes no noise. Water in the middle, an empty band at the edge — room, in case he turns back.",
      },
    },
  },
];

// Enrich the existing personas once, keeping the original contracts and legacy fact ids.
const POST_FACT_ALIASES: Record<string, string> = {
  "conf-post-1": "conf-tuition", "nap-post-1": "nap-glory",
  "du-post-1": "dufu-roof", "ada-post-2": "ada-bernoulli", "ibn-post-3": "ibn-rihla",
};
const FACT_ALIASES: Record<string, string> = {
  "conf-1": "conf-no-class", "conf-3": "conf-transmit",
  "nap-1": "nap-code", "nap-2": "nap-height", "nap-3": "nap-louisiana",
  "du-2": "dufu-count", "du-3": "dufu-roof",
  "ibn-1": "ibn-rihla", "ibn-3": "ibn-paper",
  "ada-1": "ada-notes-length", "ada-2": "ada-weave", "art-1": "weave-jinguan",
};
for (const persona of PERSONAS) {
  const prefix = { confucius: "conf-", napoleon: "nap-", dufu: "dufu-", ibnbattuta: "ibn-", ada: "ada-", artisan: "weave-" }[persona.id];
  const extraFacts = Object.values(SOURCED_FACTS).filter((f) => f.id.startsWith(prefix));
  const aliases = new Set(persona.facts.map((f) => FACT_ALIASES[f.id]).filter(Boolean));
  persona.facts = [
    ...persona.facts.map((old) => FACT_ALIASES[old.id]
      ? { ...toFactCard(SOURCED_FACTS[FACT_ALIASES[old.id]]), id: old.id }
      : old),
    ...extraFacts.filter((f) => !aliases.has(f.id) && !persona.facts.some((old) => old.id === f.id)).map(toFactCard),
  ];
  const posts = SOCIAL_POSTS.filter((post) => post.personaId === persona.id);
  persona.posts = [...posts.map((post) => toPersonaPost(post, SOURCED_FACTS[post.factId])), ...persona.posts.filter((old) => !posts.some((post) => post.id === old.id))];
  persona.posts = persona.posts.map((post) => POST_FACT_ALIASES[post.id]
    ? { ...post, fact: toFactCard(SOURCED_FACTS[POST_FACT_ALIASES[post.id]]) }
    : post);
  const scenario = SCENARIOS.find((s) => s.personaId === persona.id);
  if (scenario) persona.starters = [scenario.opener, ...persona.starters];
  persona.systemVoice += `\n${VOICE_CARDS[persona.id].prompt}`;
}

export const PERSONA_MAP: Record<PersonaId, Persona> = PERSONAS.reduce(
  (acc, p) => {
    acc[p.id] = p;
    return acc;
  },
  {} as Record<PersonaId, Persona>,
);

export const GROUP_TARGET = "group" as const;

export const GROUP_TITLE = {
  zh: "跨越时空的会客厅",
  en: "The Room Across Centuries",
};

export const GROUP_INTRO = {
  zh: "六个人，两千余年，一张长桌。这里的相遇为虚构再创作；历史背景取自精选资料，有争议的传统说法另作说明。",
  en: "Six people, more than two millennia, one long table. The meeting is fictional; historical context uses curated references, with debated traditions identified.",
};
