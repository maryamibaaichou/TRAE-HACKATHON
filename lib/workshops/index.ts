import type { L, PersonaId } from "@/lib/types";

/**
 * Choice-driven workshops for the four text personas.
 * One shared component, four content packs. No typing required, no scores:
 * the persona reacts, a historical note lands, and the session ends with an artefact.
 */

export interface WorkshopOption {
  id: string;
  label: L;
  reaction: L;
  note: L;
  /** Optional verse lines, used by the poetry workshop. */
  fragment?: L;
}

export interface WorkshopStep {
  id: string;
  prompt: L;
  options: WorkshopOption[];
}

export interface Workshop {
  personaId: PersonaId;
  title: L;
  objective: L;
  framing: L;
  steps: WorkshopStep[];
  finale: { title: L; takeaway: L; reflection?: L };
}

const confucius: Workshop = {
  personaId: "confucius",
  title: { zh: "一次为难的评断", en: "A Difficult Judgement" },
  objective: {
    zh: "替弟子拿个主意，看夫子怎么接你的话。",
    en: "Help a student decide, and watch how the Master answers.",
  },
  framing: {
    zh: "我不替你决定，我只把问题还给你。",
    en: "I will not decide for you. I hand the question back.",
  },
  steps: [
    {
      id: "first",
      prompt: {
        zh: "弟子发现好友拿了祭品，来找你评断。你先说——",
        en: "A student finds his friend took an offering. You say first —",
      },
      options: [
        {
          id: "listen",
          label: { zh: "先问清楚，再评断", en: "Hear him out before judging" },
          reaction: {
            zh: "夫子点头：先听，再断。",
            en: "The Master nods: listen first, judge after.",
          },
          note: {
            zh: "《论语·公冶长》：「听其言而观其行」。孔子看人，先听，再看他怎么做。",
            en: "Analects, Gongye Chang: “Listen to what he says and watch what he does.” Conduct, not accusation, comes first.",
          },
        },
        {
          id: "report",
          label: { zh: "立刻报官", en: "Report him at once" },
          reaction: {
            zh: "夫子摇头：快则快矣，未必公道。",
            en: "The Master shakes his head: swift, perhaps — just, perhaps not.",
          },
          note: {
            zh: "《论语·子路》里「直」与「隐」的争论，说明孔子并不把告发当成唯一的正直。",
            en: "In Zilu, the tension between uprightness and shielding kin shows the Master never treated accusation as the only virtue.",
          },
        },
        {
          id: "hide",
          label: { zh: "替他隐瞒", en: "Cover for him" },
          reaction: {
            zh: "夫子叹气：隐其过，非助也。",
            en: "The Master sighs: hiding his fault is not helping him.",
          },
          note: {
            zh: "《论语·卫灵公》：「过而不改，是谓过矣」。错不可怕，怕的是不改。",
            en: "Analects, Wei Ling Gong: “To have a fault and not correct it — that is the real fault.”",
          },
        },
      ],
    },
    {
      id: "second",
      prompt: {
        zh: "你现在得知：他家中已经断粮。接下来呢？",
        en: "You now learn that his family had no food. What now?",
      },
      options: [
        {
          id: "help",
          label: { zh: "帮他改过，也帮他谋生计", en: "Help him mend it, and find a living" },
          reaction: {
            zh: "夫子说：这就对了。",
            en: "The Master says: that is the way.",
          },
          note: {
            zh: "《论语·雍也》：「己欲立而立人，己欲达而达人」。仁，是让别人也站得住。",
            en: "Analects, Yong Ye: “Wishing to stand, help others stand.” Ren means letting others stand too.",
          },
        },
        {
          id: "repay",
          label: { zh: "只还钱，不再往来", en: "Repay it, then cut ties" },
          reaction: {
            zh: "夫子：清了账，未必清了心。",
            en: "The Master: the debt is settled; the heart may not be.",
          },
          note: {
            zh: "《论语·里仁》：「君子喻于义，小人喻于利」。只算利益，关系就走到了头。",
            en: "Analects, Li Ren: “The gentleman understands what is right; the small man understands profit.”",
          },
        },
        {
          id: "leave",
          label: { zh: "由他去了", en: "Let it go" },
          reaction: {
            zh: "夫子反问：若挨饿的是你呢？",
            en: "The Master asks: what if you were the hungry one?",
          },
          note: {
            zh: "《论语·颜渊》：「己所不欲，勿施于人」。恕，是把别人的处境放到自己身上。",
            en: "Analects, Yan Yuan: “Do not do to others what you would not want done to you.”",
          },
        },
      ],
    },
  ],
  finale: {
    title: { zh: "夫子把问题还给了你", en: "The Master hands it back" },
    reflection: { zh: "如果祭品的主人也在挨饿，你会改变哪一个判断？为什么？", en: "If the owner of the offering were also hungry, which judgement would you change, and why?" },
    takeaway: {
      zh: "这里采用一种《论语》式的追问：先听，再看处境，最后才下判断。回看你的选择：你在哪一步做到了，哪一步还值得重想？",
      en: "This exercise uses an Analects-inspired way of asking: listen, weigh circumstances, then judge. Look back at your choices: where did you follow that approach, and what would you reconsider?",
    },
  },
};

const napoleon: Workshop = {
  personaId: "napoleon",
  title: { zh: "奥斯特里茨之前的两个决定", en: "Two Decisions Before Austerlitz" },
  objective: {
    zh: "你是指挥官。每个决定都有代价。",
    en: "You are in command. Every decision has a price.",
  },
  framing: {
    zh: "告诉我你的选择，我告诉你它的账单。",
    en: "Give me your choice; I will give you its bill.",
  },
  steps: [
    {
      id: "supply",
      prompt: {
        zh: "1805 年秋，大军东进，补给线越拉越长。你下令——",
        en: "Autumn 1805. Your army marches east, supply lines stretching. You order —",
      },
      options: [
        {
          id: "speed",
          label: { zh: "全速前进，就地筹粮", en: "Force the pace, live off the land" },
          reaction: {
            zh: "副官提醒：速度赢了，士兵的胃在输。",
            en: "Your aide warns: speed wins, stomachs lose.",
          },
          note: {
            zh: "法军靠就地征发维持高速机动，机动性强，但高度依赖沿途富庶地区。",
            en: "French armies marched fast by requisitioning locally — mobile, but dependent on rich country.",
          },
        },
        {
          id: "halt",
          label: { zh: "停下来等补给", en: "Halt and wait for supplies" },
          reaction: {
            zh: "敌军会感谢你的耐心。",
            en: "The enemy will thank you for your patience.",
          },
          note: {
            zh: "乌尔姆战役前，速度正是法军完成合围的关键。慢下来，机会就没了。",
            en: "Before Ulm, speed was what made the encirclement possible. Slow down and it closes.",
          },
        },
        {
          id: "detach",
          label: { zh: "分兵留守补给线", en: "Detach troops to guard the line" },
          reaction: {
            zh: "战线安全了，拳头却小了。",
            en: "The line is safer; the fist is smaller.",
          },
          note: {
            zh: "分兵守线会削弱决战时的兵力集中，这是拿破仑最不愿付出的代价。",
            en: "Guarding lines disperses the concentration Napoleon needed for the decisive battle.",
          },
        },
      ],
    },
    {
      id: "heights",
      prompt: {
        zh: "12 月 2 日清晨，普拉岑高地就在眼前。你——",
        en: "Dawn, 2 December. The Pratzen Heights ahead. You —",
      },
      options: [
        {
          id: "lure",
          label: { zh: "诱敌来攻，再夺高地", en: "Lure them in, then take the heights" },
          reaction: {
            zh: "元帅们捏了把汗，但机会来了。",
            en: "Your marshals hold their breath — and the opening comes.",
          },
          note: {
            zh: "奥斯特里茨之战，法军示弱诱使俄奥联军进攻，随后反击普拉岑高地，撕裂对方战线。",
            en: "At Austerlitz, feigned weakness drew the allies forward before the counterattack split their line at the Pratzen Heights.",
          },
        },
        {
          id: "frontal",
          label: { zh: "全线强攻", en: "Attack along the whole line" },
          reaction: {
            zh: "勇气可嘉，代价也会很大。",
            en: "Admirable courage, and a matching bill.",
          },
          note: {
            zh: "兵力相当时，正面强攻很难形成局部优势，伤亡会迅速放大。",
            en: "Against equal numbers, a frontal assault rarely creates local superiority — casualties multiply.",
          },
        },
        {
          id: "dig",
          label: { zh: "原地固守", en: "Dig in" },
          reaction: {
            zh: "你把主动权让给了对面。",
            en: "You have handed the initiative to the other side.",
          },
          note: {
            zh: "联军兵力占优，拖延只会让他们更从容地部署。",
            en: "The allies outnumbered him; delay only let them deploy at leisure.",
          },
        },
      ],
    },
  ],
  finale: {
    title: { zh: "你的战役，以及它的代价", en: "Your campaign, its costs" },
    reflection: { zh: "你接受了哪一种代价？承担它的人，和做决定的人相同吗？", en: "Which cost did you accept, and would the person bearing it be the person who made the decision?" },
    takeaway: {
      zh: "奥斯特里茨（1805-12-02）是拿破仑最辉煌的胜利，但冒险一直在消耗人力与外交空间。1806年开始的大陆封锁影响了欧洲贸易，也给帝国治理增加了压力；不能用单一原因解释他的覆败。",
      en: "Austerlitz (2 Dec 1805) was his finest victory, yet each gamble spent men and diplomatic room. The Continental System introduced in 1806 disrupted trade and strained imperial rule; it is one factor among many in his eventual defeat.",
    },
  },
};

const dufu: Workshop = {
  personaId: "dufu",
  title: { zh: "与杜甫同题一首诗", en: "A Poem with Du Fu" },
  objective: {
    zh: "选三样东西，他替你把它写成诗。",
    en: "Choose three things; he shapes them into verse.",
  },
  framing: {
    zh: "意象你来挑，句子我们慢慢磨。",
    en: "You choose the images; we grind the lines together.",
  },
  steps: [
    {
      id: "image",
      prompt: { zh: "先挑一个意象。", en: "First, an image." },
      options: [
        {
          id: "petals",
          label: { zh: "落花", en: "Falling petals" },
          reaction: { zh: "花落，是时间走过的声音。", en: "Petals falling: the sound of time passing." },
          note: {
            zh: "杜甫写落花，写的常是春天和人事一起凋谢。",
            en: "When Du Fu writes of falling petals, spring and human affairs fade together.",
          },
          fragment: { zh: "落花满径水东流", en: "Petals fill the path, the river flows east" },
        },
        {
          id: "boat",
          label: { zh: "孤舟", en: "A lone boat" },
          reaction: { zh: "船小，江大，人更远。", en: "Small boat, wide river, farther still." },
          note: {
            zh: "孤舟是他晚年漂泊的写照，《旅夜书怀》里就有「危樯独夜舟」。",
            en: "The lone boat mirrors his late wandering, as in “Thoughts on a Night Journey”.",
          },
          fragment: { zh: "孤舟一叶下夔州", en: "A single boat drifts down to Kuizhou" },
        },
        {
          id: "moon",
          label: { zh: "明月", en: "The bright moon" },
          reaction: { zh: "月照两处人。", en: "One moon over two distant people." },
          note: {
            zh: "《月夜》里，他想象妻子在鄜州看月，自己却孤身沦陷在长安。",
            en: "In “Moonlit Night” he imagines his wife watching the moon in Fuzhou while he is alone in Chang'an.",
          },
          fragment: { zh: "明月徘徊照短亭", en: "The moon lingers above the wayside pavilion" },
        },
      ],
    },
    {
      id: "scene",
      prompt: { zh: "再选一个场景。", en: "Now, a setting." },
      options: [
        {
          id: "river",
          label: { zh: "江边", en: "By the river" },
          reaction: { zh: "江水最懂愁。", en: "The river understands sorrow best." },
          note: { zh: "晚年的杜甫，大半时间都在江上。", en: "Much of his later life was spent on rivers." },
          fragment: { zh: "江风入夜吹残烛", en: "Night wind off the river worries the last candle" },
        },
        {
          id: "temple",
          label: { zh: "山寺", en: "A mountain temple" },
          reaction: { zh: "钟声一响，人就静了。", en: "One bell, and the world quiets." },
          note: { zh: "乱世之中，山寺是他短暂的歇息处。", en: "In chaotic years, temples were brief places of rest." },
          fragment: { zh: "山寺钟声出翠微", en: "From the green hills, a temple bell" },
        },
        {
          id: "home",
          label: { zh: "故园", en: "The old home" },
          reaction: { zh: "回不去的地方，最常入诗。", en: "The place you cannot return to enters verse most often." },
          note: { zh: "故园在诗里，既是家，也是破碎的天下。", en: "Home in his poems is both household and a broken world." },
          fragment: { zh: "故园芜没草青青", en: "The old garden lies wild, yet the grass is green" },
        },
      ],
    },
    {
      id: "mood",
      prompt: { zh: "最后，定一个心境。", en: "Last, the mood." },
      options: [
        {
          id: "friend",
          label: { zh: "怀人", en: "Missing someone" },
          reaction: { zh: "好，那就把想念写轻一点。", en: "Good — let us write the longing lightly." },
          note: { zh: "他的怀人诗，常常越克制越动人。", en: "His poems of longing are most moving when most restrained." },
          fragment: {
            zh: "故交零落天涯远，\n一夜乡心两处同",
            en: "Old friends scattered at the ends of the earth;\none night, one homesickness, shared in two places",
          },
        },
        {
          id: "nation",
          label: { zh: "忧国", en: "Grief for the nation" },
          reaction: { zh: "这一句，要沉住气。", en: "This line must hold its weight." },
          note: {
            zh: "「沉郁顿挫」说的正是他把时代的重量压进句子里。",
            en: "“Sombre and measured” is exactly this: the weight of an age pressed into a line.",
          },
          fragment: {
            zh: "关河摇落兵戈里，\n家国飘摇入梦频",
            en: "Passes and rivers wither under arms;\na shaken homeland keeps entering my dreams",
          },
        },
        {
          id: "spring",
          label: { zh: "惜春", en: "Pity for spring" },
          reaction: { zh: "惜春，其实是惜人。", en: "Pity for spring is really pity for people." },
          note: { zh: "《春望》的花与鸟既可读作被赋予情感，也可读作引出诗人的伤感；这里采用一种文学解读。", en: "The flowers and birds in “Spring View” can be read as sharing grief or as evoking the poet’s grief; this is a literary interpretation." },
          fragment: {
            zh: "花发不堪频回首，\n春光不与鬓毛新",
            en: "Blossoms make it hard to look back;\nspring returns, but my hair does not",
          },
        },
      ],
    },
  ],
  finale: {
    title: { zh: "你们合写的四句", en: "Four lines you wrote together" },
    reflection: { zh: "改一个词，让最后一句更像你自己的经历。它改变了怎样的心境？", en: "Change one word so the last line reflects your own experience. How does that change the mood?" },
    takeaway: {
      zh: "杜甫写诗，意象先行：景物不是背景，而是他把时代与遭遇装进去的容器。以上是拟作，不是杜甫原句。",
      en: "Du Fu begins with images: scenery is not backdrop but the vessel for an age and a life. These lines are pastiche, not his original verse.",
    },
  },
};

const ibn: Workshop = {
  personaId: "ibnbattuta",
  title: { zh: "和白图泰走一段路", en: "Travel with Ibn Battuta" },
  objective: {
    zh: "选两个目的地，看看路上会遇到什么。",
    en: "Pick two destinations and see who you meet.",
  },
  framing: {
    zh: "我原本只想去麦加，二十四年后才回到丹吉尔。这次请你选一条想象的路线，不是重演我的行程。",
    en: "I meant only to reach Mecca; my first return to Tangier came twenty-four years later. Choose an imagined route here, rather than replaying my itinerary.",
  },
  steps: [
    {
      id: "first",
      prompt: { zh: "1325 年，你离开丹吉尔。第一站——", en: "1325. You leave Tangier. First stop —" },
      options: [
        {
          id: "mecca",
          label: { zh: "麦加：先去朝觐", en: "Mecca: begin with the pilgrimage" },
          reaction: { zh: "这是所有人旅程的起点。", en: "This is where every journey begins." },
          note: {
            zh: "他于1325年为朝觐离开丹吉尔，1326年到达麦加；朝觐之行后来扩展为更长的旅程。",
            en: "He left Tangier for the pilgrimage in 1325 and reached Mecca in 1326; the pilgrimage grew into a much longer journey.",
          },
        },
        {
          id: "cairo",
          label: { zh: "开罗：看看尼罗河", en: "Cairo: see the Nile" },
          reaction: { zh: "这座城市的规模会吓你一跳。", en: "The size of this city will startle you." },
          note: {
            zh: "他详细记述了开罗的繁华，把它列为当时最大的城市之一。",
            en: "He described Cairo's splendour in detail, counting it among the greatest cities of his day.",
          },
        },
        {
          id: "byzantium",
          label: { zh: "君士坦丁堡：去见拜占庭", en: "Constantinople: meet Byzantium" },
          reaction: { zh: "基督徒的城市，也进了他的游记。", en: "A Christian city also entered his book." },
          note: {
            zh: "他也记录非穆斯林地区，因此游记成了研究当时世界的珍贵材料。",
            en: "He recorded non-Muslim lands too, which makes his account precious for world history.",
          },
        },
      ],
    },
    {
      id: "second",
      prompt: { zh: "下一程，你更想看——", en: "Next, you would rather see —" },
      options: [
        {
          id: "delhi",
          label: { zh: "德里：去苏丹的宫廷", en: "Delhi: the sultan's court" },
          reaction: { zh: "慷慨与猜忌，一样都不少。", en: "Generosity and suspicion, in equal measure." },
          note: {
            zh: "他在德里苏丹穆罕默德·本·图格鲁克手下任法官，既受重赏，也屡遭怀疑。",
            en: "He served as a judge under Sultan Muhammad bin Tughluq, richly rewarded and repeatedly suspected.",
          },
        },
        {
          id: "damascus",
          label: { zh: "大马士革：听学者辩论", en: "Damascus: hear the scholars" },
          reaction: { zh: "这里的学者和清真寺，让他停留许久。", en: "Its scholars and mosques kept him a long while." },
          note: {
            zh: "他对大马士革的宗教与学术生活有大量记述，是了解当时学术网络的窗口。",
            en: "His detailed account of Damascus is a window onto fourteenth-century scholarly networks.",
          },
        },
        {
          id: "quanzhou",
          label: { zh: "泉州：去看看中国", en: "Quanzhou: see China" },
          reaction: { zh: "东方的港口让他啧啧称奇。", en: "The eastern harbour astonished him." },
          note: {
            zh: "他声称到过中国，但相关记述有争议，读的时候需要和其他史料对照。",
            en: "He claimed to have reached China, but that account is disputed and needs checking against other sources.",
          },
        },
      ],
    },
  ],
  finale: {
    title: { zh: "你的旅程被写进了游记", en: "Your journey enters the Rihla" },
    reflection: { zh: "你选择的路线中，哪一段最需要别的史料来印证？你会寻找什么证据？", en: "Which part of your chosen route most needs another source, and what evidence would you seek?" },
    takeaway: {
      zh: "《伊本·白图泰游记》由伊本·朱赞记录整理，是了解 14 世纪伊斯兰世界的一手材料，但其中也有夸张与传闻，需要和其他史料互证。",
      en: "The Rihla, compiled by Ibn Juzayy, is a first-hand source on the fourteenth-century Islamic world — but it also carries exaggeration and hearsay, and must be cross-checked.",
    },
  },
};

export const WORKSHOPS: Partial<Record<PersonaId, Workshop>> = {
  confucius,
  napoleon,
  dufu,
  ibnbattuta: ibn,
};

export function getWorkshop(personaId: PersonaId): Workshop | undefined {
  return WORKSHOPS[personaId];
}

/** Weaving goals for Ada and A-Jin, checked against the live loom config. */
export interface WeaveGoal {
  title: L;
  objective: L;
  success: L;
  target: { motif: "cloud" | "lozenge" | "bird" | "wave" | "star"; warp: number; weft: number; palette?: string };
}

export const WEAVE_GOALS: Record<"ada" | "artisan", WeaveGoal> = {
  ada: {
    title: { zh: "配置这组织造指令", en: "Configure these weaving instructions" },
    objective: {
      zh: "把指令设为菱格、18根经线、12行纬线。对照卡片观察布面：孔位决定提经，预览采用简化表现。",
      en: "Set lozenge, 18 warp threads and 12 weft rows. Compare the cards with the cloth: holes select warp lifts, and the previews use simplified visual styles.",
    },
    success: {
      zh: "指令设置已符合要求。再改一个参数，观察卡片和布面怎样一起改变；点选卡片孔位可以追踪对应的经线。",
      en: "The settings match. Change one parameter and watch the cards and cloth change together; select a card position to trace its warp thread.",
    },
    target: { motif: "lozenge", warp: 18, weft: 12 },
  },
  artisan: {
    title: { zh: "锦院的委托", en: "A commission from the weaving house" },
    objective: {
      zh: "客人要一段送别的锦：云气纹，蜀锦朱砂色。织对这两样，就能交付。",
      en: "A client wants a farewell brocade: cloud motif, Shu cinnabar. Get those two right and it is ready to deliver.",
    },
    success: {
      zh: "纹样和丝色都对了。这段锦，可以包起来送人了。",
      en: "Motif and colour are both right. This cloth can be wrapped and given away.",
    },
    target: { motif: "cloud", warp: 16, weft: 16, palette: "cinnabar" },
  },
};
