import type {
  ChatResult,
  ChatTurnInput,
  Lang,
  Mood,
  Persona,
  PersonaId,
  StudioFeedback,
} from "@/lib/types";
import { PERSONA_MAP } from "@/lib/personas";
import { RUBRIC } from "./prompt";
import type { L } from "@/lib/types";
import { findMisunderstanding, normalizeLine, SCENARIOS, toChatResult } from "@/lib/content";
import { toContextCard } from "@/lib/content/content.types";
import { fact } from "@/lib/content/sources";

/**
 * Scripted demo fallback.
 *
 * Used only when no live model is configured or the call fails. Every response
 * is curated, persona-specific and explicitly labelled `source: "scripted"`.
 * Facts referenced here come from `lib/personas.ts` and are never invented.
 */

interface Beat {
  keys?: string[];
  text: L;
  gloss?: L;
  mood: Mood;
  factId?: string;
  followUps: [L, L, L];
}

interface GroupBeat {
  keys?: string[];
  lines: { personaId: PersonaId; text: L }[];
  fact?: { personaId: PersonaId; factId: string };
  followUps: [L, L, L];
}

const SCRIPTED: Record<PersonaId, { beats: Beat[]; fallback: Beat }> = {
  confucius: {
    beats: [
      {
        keys: ["仁", "ren", "善", "good", "道德", "virtue", "kind"],
        text: {
          zh: "仁不远。你进门时扶了一下那把要倒的椅子——那就是起手。若连眼前的人都看不见，谈天下便太空了。你最近做过的一件小事，是什么？",
          en: "Ren is not far. You steadied the chair at the door before you spoke — that is where it begins. If you cannot see the person in front of you, talk of the world is empty. What small thing did you do recently?",
        },
        gloss: {
          zh: "“仁”在《论语》中反复出现，常与“爱人”、克己复礼相关，并非单一格言。",
          en: "Ren recurs throughout the Analects, tied to loving others and to self-restraint in ritual — not a single slogan.",
        },
        mood: "warm",
        followUps: [
          { zh: "如果对方不领情呢？", en: "What if they refuse the kindness?" },
          { zh: "仁和礼，哪个在先？", en: "Ren or ritual — which comes first?" },
          { zh: "现代人还需要礼吗？", en: "Do modern people still need ritual?" },
        ],
      },
      {
        keys: ["周游", "旅行", "国家", "travel", "state", "wander", "journey"],
        text: {
          zh: "我离家十四年，最想念的不是鲁国的酒，是路上肯让我借宿的人。你若远行，先问人家的规矩，再说自己的道理。你要去哪里？",
          en: "Fourteen years from home, and what I missed was not the wine of Lu but the people who gave me a bed. If you travel, ask their rules before you offer your reasons. Where are you going?",
        },
        mood: "melancholy",
        factId: "conf-2",
        followUps: [
          { zh: "路上最难的是什么？", en: "What was hardest on the road?" },
          { zh: "您后悔离开鲁国吗？", en: "Did you regret leaving Lu?" },
          { zh: "旅行能学会仁吗？", en: "Can travel teach ren?" },
        ],
      },
      {
        keys: ["学", "教", "老师", "学生", "student", "teach", "learn", "school"],
        text: {
          zh: "教人如种树：先看他是什么土，再决定浇多少水。学生不肯学，多半不是懒，是怕在众人面前显得笨。你愿意先问他一句什么？",
          en: "Teaching is planting: first see what soil you have, then decide how much water. A student who refuses to learn is often not lazy but afraid of looking foolish. What would you ask him first?",
        },
        mood: "curious",
        factId: "conf-3",
        followUps: [
          { zh: "如果他确实不想学呢？", en: "And if he truly does not want to learn?" },
          { zh: "有教无类，做得到吗？", en: "Is teaching everyone realistic?" },
          { zh: "您最看重学生哪一点？", en: "What do you value most in a student?" },
        ],
      },
      {
        keys: ["未来", "手机", "科技", "future", "phone", "technology", "ai", "internet"],
        text: {
          zh: "你们把天下装进一块发光的板子，却常常看不见同桌的人。器物愈利，礼愈要慢。若明日不许你用那块板子，你第一件事会去做什么？",
          en: "You put the world into a glowing slab, yet often fail to see the person at your table. The sharper the tool, the slower the courtesy must be. If the slab were taken away tomorrow, what would you do first?",
        },
        mood: "amused",
        followUps: [
          { zh: "您会用手机吗？", en: "Would you use a phone?" },
          { zh: "技术会让人更孤独吗？", en: "Does technology make people lonelier?" },
          { zh: "怎么教人慢下来？", en: "How do you teach slowness?" },
        ],
      },
      {
        keys: ["朋友", "友谊", "friend", "friendship", "孤独", "lonely"],
        text: {
          zh: "有朋自远方来，不亦乐乎——这句你们背得太熟，反而忘了“远方”的分量。朋友不是随时能见的人，是你愿意为他走一段路的人。你愿意为谁走这段路？",
          en: "“A friend comes from afar — is that not a joy?” You recite it so well that you forget the weight of “afar”. A friend is not someone always available, but someone you would walk for. For whom would you walk?",
        },
        mood: "warm",
        followUps: [
          { zh: "朋友之间该说实话吗？", en: "Should friends always be honest?" },
          { zh: "怎么面对朋友的离开？", en: "How do you face a friend leaving?" },
          { zh: "您有真正的朋友吗？", en: "Did you have true friends?" },
        ],
      },
    ],
    fallback: {
      text: {
        zh: "你问得很急。先坐下，把问题再说一遍——这一次，说慢一点。许多难题不是没有答案，是我们没听清它到底在问什么。",
        en: "You ask in a hurry. Sit, and put the question again — slower this time. Many hard questions are not unanswered; we simply have not heard what they are really asking.",
      },
      mood: "curious",
      followUps: [
        { zh: "从哪儿说起？", en: "Where should I begin?" },
        { zh: "您会怎么判断对错？", en: "How do you judge right from wrong?" },
        { zh: "能讲一件您的日常吗？", en: "Tell me an ordinary day of yours." },
      ],
    },
  },

  napoleon: {
    beats: [
      {
        keys: ["滑铁卢", "waterloo", "失败", "fail", "lose", "defeat"],
        text: {
          zh: "滑铁卢？那天下雨，泥地把炮拖住了。人们爱谈命运，我谈路况。你最近的一次失败，是判断错了，还是地面太湿？",
          en: "Waterloo? It rained, and the mud held the guns. People love to talk of fate; I talk about the ground. Your last failure — was the judgement wrong, or was the ground simply wet?",
        },
        mood: "stern",
        followUps: [
          { zh: "失败后该怎么复盘？", en: "How do you review a failure?" },
          { zh: "您后悔哪一步？", en: "Which step do you regret?" },
          { zh: "运气占几成？", en: "How much is luck?" },
        ],
      },
      {
        keys: ["矮", "身高", "short", "height", "tall"],
        text: {
          zh: "我的身高？去量我的帽子。英国人的漫画把我画小了半个头，你们的记忆就跟着矮了半个头。宣传比炮弹更持久——你现在信的是史实，还是一幅画？",
          en: "My height? Measure my hat. British caricature shrank me half a head, and your memory shrank with it. Propaganda outlives cannon — are you believing a fact now, or a drawing?",
        },
        gloss: {
          zh: "法制单位与英制单位换算的混乱，加上政治漫画，共同造成了“矮个子”的刻板印象。",
          en: "Confusion between French and English units, plus political caricature, created the “short Napoleon” stereotype.",
        },
        mood: "amused",
        factId: "nap-2",
        followUps: [
          { zh: "您的真实身高是多少？", en: "So how tall were you?" },
          { zh: "您在意后人怎么想您吗？", en: "Do you care what posterity thinks?" },
          { zh: "形象该怎么管理？", en: "How should one manage an image?" },
        ],
      },
      {
        keys: ["法律", "法典", "制度", "规则", "law", "code", "rule", "legal", "manage"],
        text: {
          zh: "法典比战役长寿。战役靠一个人，条款靠所有人反复使用。你要立规矩，先问三件事：谁执行、谁付钱、违反了怎么办。你想管的是什么？",
          en: "A code outlives a battle. A battle depends on one man; a clause is used again by everyone. Before you write a rule, answer three things: who enforces it, who pays, and what happens when it breaks. What are you trying to govern?",
        },
        mood: "inspired",
        factId: "nap-1",
        followUps: [
          { zh: "如果没人愿意执行呢？", en: "What if nobody will enforce it?" },
          { zh: "规则会扼杀自由吗？", en: "Do rules kill freedom?" },
          { zh: "怎么让规则被尊重？", en: "How do you make a rule respected?" },
        ],
      },
      {
        keys: ["食堂", "排队", "queue", "canteen", "lunch", "efficien", "管理", "效率"],
        text: {
          zh: "排队不是礼仪问题，是流量问题。三件事：分流、定责、标价。设三道窗口，各配一名“面包官”，插队者次日收盘子。代价是你要多派三个人。你付得起吗？",
          en: "A queue is not a manners problem; it is a throughput problem. Three things: split the flow, assign one owner, name the cost. Three counters, one bread officer each, queue-jumpers wash trays tomorrow. The cost is three extra people. Can you pay it?",
        },
        mood: "inspired",
        followUps: [
          { zh: "如果窗口不够呢？", en: "What if there are not enough counters?" },
          { zh: "怎么让人愿意遵守？", en: "How do you get buy-in?" },
          { zh: "这算不算管得太细？", en: "Is this over-management?" },
        ],
      },
      {
        keys: ["战争", "war", "军队", "army", "野心", "ambition", "power"],
        text: {
          zh: "野心是借来的火：烧暖了帐篷，也会烧到帐杆。我见过太多把“必要”挂在嘴边的人。你若真要权力，先说清楚你准备失去什么。你准备失去什么？",
          en: "Ambition is borrowed fire: it warms the tent and then takes the poles. I have met too many who say “necessary”. If you truly want power, name what you are prepared to lose. What will you lose?",
        },
        mood: "stern",
        followUps: [
          { zh: "您失去过什么？", en: "What did you lose?" },
          { zh: "权力值得吗？", en: "Is power worth it?" },
          { zh: "怎么约束野心？", en: "How is ambition restrained?" },
        ],
      },
    ],
    fallback: {
      text: {
        zh: "目标、资源、期限。没有这三样，任何建议都是空谈。你先把这三样写在纸上，再来问我怎么打赢。",
        en: "Objective, resources, deadline. Without these three, advice is noise. Write them down, then come back and ask me how to win.",
      },
      mood: "stern",
      followUps: [
        { zh: "如果资源不够？", en: "And if resources are short?" },
        { zh: "期限太紧怎么办？", en: "What if the deadline is impossible?" },
        { zh: "怎么选目标？", en: "How do I choose the objective?" },
      ],
    },
  },

  dufu: {
    beats: [
      {
        keys: ["草堂", "成都", "chengdu", "cottage", "huanhua", "浣花"],
        text: {
          zh: "浣花溪的水很浅，雨后会漫到阶前。我在那里住了约四年，屋顶补了又破。你若要来看，别挑秋天——风比客人先到。你住的地方，窗外有什么声音？",
          en: "The Huanhua Stream is shallow; after rain it reaches the steps. I lived there some four years and patched the roof more than once. If you visit, avoid autumn — the wind arrives before the guest. What sounds are outside your window?",
        },
        mood: "warm",
        factId: "du-1",
        followUps: [
          { zh: "草堂现在还在吗？", en: "Does the cottage still exist?" },
          { zh: "您在成都写过哪些诗？", en: "What did you write in Chengdu?" },
          { zh: "为什么总是写屋顶？", en: "Why always the roof?" },
        ],
      },
      {
        keys: ["写", "诗", "写作", "poem", "poetry", "write", "verse"],
        text: {
          zh: "先写你手边最具体的东西：一只裂了口的碗，或楼道里那盏总是晚亮三秒的灯。具体的物件会替你说话。你现在能看见什么？",
          en: "Start with the most concrete thing within reach: a chipped bowl, or the stairwell light that is always three seconds late. Objects will speak for you. What can you see right now?",
        },
        mood: "inspired",
        factId: "du-2",
        followUps: [
          { zh: "写不出怎么办？", en: "What if nothing comes?" },
          { zh: "要不要用华丽的词？", en: "Should I use ornate words?" },
          { zh: "诗一定要悲伤吗？", en: "Must poetry be sad?" },
        ],
      },
      {
        keys: ["苦", "难", "孤独", "悲伤", "sad", "lonely", "hardship", "war", "安史", "乱"],
        text: {
          zh: "乱世里最先坏的不是城墙，是账本和秤。我写苦难，不是为了叫苦，是怕那些细节被后来的人抹平。你若心里难过，先找一件能摸到的东西。它在吗？",
          en: "In a broken age, what fails first is not the wall but the ledger and the scale. I write hardship not to complain, but because I fear later people will smooth away the details. If your heart is heavy, find one thing you can touch. Is it there?",
        },
        mood: "melancholy",
        factId: "du-3",
        followUps: [
          { zh: "您怎么熬过那些年？", en: "How did you endure those years?" },
          { zh: "苦难值得被写吗？", en: "Is suffering worth writing?" },
          { zh: "怎么安慰一个难过的人？", en: "How do you comfort someone?" },
        ],
      },
      {
        keys: ["李白", "li bai", "朋友", "friend", "友谊"],
        text: {
          zh: "他像酒，我像药。我们见过几面，他写诗快得像不等墨干。后世把我们并称，其实我们连道别都没来得及好好说。你有没有一个来不及道别的人？",
          en: "He was wine; I was medicine. We met only a few times, and his poems came faster than the ink could dry. Later ages paired our names, yet we never even managed a proper farewell. Do you have someone you never said goodbye to?",
        },
        mood: "melancholy",
        followUps: [
          { zh: "他是什么样的人？", en: "What was he like?" },
          { zh: "您嫉妒过他的才华吗？", en: "Did you envy his talent?" },
          { zh: "朋友之间需要常见面吗？", en: "Do friends need to meet often?" },
        ],
      },
    ],
    fallback: {
      text: {
        zh: "你方才那句话里，有一个画面我一直没忘。它是什么颜色的？先别解释颜色，只说声音——是楼道的灯在响，还是水在滴。细节会替你走到道理前面。",
        en: "There is an image in your last sentence I cannot forget. What colour is it? Do not explain — just the sound: a stairwell light clicking, or water dripping. The detail will reach the meaning before you do.",
      },
      mood: "curious",
      followUps: [
        { zh: "为什么要问颜色？", en: "Why ask about colour?" },
        { zh: "细节真的那么重要吗？", en: "Do details really matter?" },
        { zh: "帮我把这写成三行。", en: "Help me turn this into three lines." },
      ],
    },
  },

  ibnbattuta: {
    beats: [
      {
        keys: ["中国", "泉州", "china", "quanzhou", "port", "zayton", "海"],
        text: {
          zh: "泉州的码头让我忘了回家的路。瓷器、丝绸、纸做的钱，还有说话像唱歌的商人。我在那里学会：一个港口先教人谦虚，再教人做生意。你想去哪个港口？",
          en: "The docks of Quanzhou made me forget the road home. Porcelain, silk, paper money, merchants who spoke like singing. A port teaches humility before it teaches trade. Which port do you want to see?",
        },
        mood: "curious",
        factId: "ibn-3",
        followUps: [
          { zh: "您在中国待了多久？", en: "How long did you stay in China?" },
          { zh: "您最喜欢哪个城市？", en: "Which city did you love most?" },
          { zh: "海上旅行可怕吗？", en: "Was sea travel frightening?" },
        ],
      },
      {
        keys: ["游记", "记录", "真假", "rihla", "book", "invent", "exaggerat", "口述", "true"],
        text: {
          zh: "我说，书记官写。他写得比我漂亮，也删去我一部分夸张。你问哪句是真的？我只能说：我走过的路是真的，我讲的故事需要打一点折扣。你愿意听哪一种？",
          en: "I dictated; the clerk wrote. He wrote better than I spoke and cut some of my exaggeration. Which sentence is true? I can only say: the road was real, my stories need a discount. Which would you rather hear?",
        },
        gloss: {
          zh: "《游记》由伊本·朱赞据其口述整理，因此既有亲历，也有听闻与文学加工。",
          en: "The Rihla was compiled by Ibn Juzayy from dictation, so it blends eyewitness memory, hearsay and literary shaping.",
        },
        mood: "amused",
        factId: "ibn-1",
        followUps: [
          { zh: "您为什么要夸张？", en: "Why exaggerate?" },
          { zh: "书记官删了什么？", en: "What did the clerk cut?" },
          { zh: "游记能当史料吗？", en: "Can the Rihla be used as a source?" },
        ],
      },
      {
        keys: ["语言", "朋友", "language", "friend", "沟通", "understand"],
        text: {
          zh: "一句问候，一个价格，一个笑容。语言不通时，钱和手势比语法管用；但真正的朋友，是你愿意坐下来吃完一顿饭的人。你最近和谁吃过一顿慢饭？",
          en: "One greeting, one price, one smile. Without a shared language, coins and gestures beat grammar — but a real friend is someone you will sit through a whole meal with. With whom did you last eat slowly?",
        },
        mood: "warm",
        factId: "ibn-2",
        followUps: [
          { zh: "您学了几种语言？", en: "How many languages did you learn?" },
          { zh: "怎么克服害羞？", en: "How do you overcome shyness?" },
          { zh: "旅行会改变一个人吗？", en: "Does travel change a person?" },
        ],
      },
      {
        keys: ["旅行", "公里", "travel", "journey", "累", "far"],
        text: {
          zh: "你们把三个月的路压成三个时辰。快是好事，但快到没有路上的故事，就亏了。旅行不是从一地到另一地，是让一地改变你。哪一次出发改变过你？",
          en: "You compress three months of road into three hours. Speed is good, but if it is so fast that the road tells no stories, you lose. Travel is not moving between places; it is letting a place move you. Which departure changed you?",
        },
        mood: "inspired",
        factId: "ibn-2",
        followUps: [
          { zh: "您最远到过哪里？", en: "How far did you go?" },
          { zh: "您想家吗？", en: "Did you miss home?" },
          { zh: "旅行的意义是什么？", en: "What is travel for?" },
        ],
      },
    ],
    fallback: {
      text: {
        zh: "先别问意义。告诉我，你住的那条街，早上第一个开门的是谁？他卖什么，几点开？一个城市真正的入口，往往不在车站。",
        en: "Do not ask for meaning yet. Tell me: on your street, who opens first in the morning? What do they sell, and at what hour? A city's real entrance is rarely the station.",
      },
      mood: "curious",
      followUps: [
        { zh: "为什么问这些小事？", en: "Why ask about small things?" },
        { zh: "城市有性格吗？", en: "Do cities have personalities?" },
        { zh: "您会怎么介绍我的城市？", en: "How would you describe my city?" },
      ],
    },
  },

  ada: {
    beats: [
      {
        keys: ["计算机", "机器", "程序", "ai", "computer", "program", "machine", "算法", "algorithm"],
        text: {
          zh: "机器不会“思考”，除非你先把思考写成步骤。分析机能按规则改变符号，这已经足够惊人——但它不会自己决定要做什么。你希望它替你做哪一步？",
          en: "A machine does not think unless you first write thinking as steps. The Analytical Engine can transform symbols by rule — astonishing enough, but it will not decide what to do. Which step would you hand to it?",
        },
        gloss: {
          zh: "洛芙莱斯在1843年的注释中强调，分析机执行的是人给定的规则，而非自主意图。",
          en: "In her 1843 Notes, Lovelace stressed that the Engine executes rules a person supplies; it has no autonomous intention.",
        },
        mood: "inspired",
        factId: "ada-1",
        followUps: [
          { zh: "机器能有创造力吗？", en: "Can machines be creative?" },
          { zh: "程序和人有什么区别？", en: "What separates a program from a person?" },
          { zh: "我该学什么？", en: "What should I learn?" },
        ],
      },
      {
        keys: ["织", "织机", "织布", "布料", "weav", "loom", "jacquard", "提花", "丝绸", "丝线"],
        text: {
          zh: "我借织机说明分析机：打孔卡片抬起经线，正如指令改变符号。织机不“理解”花，却织出了花。你的想法里，哪一部分可以被写成卡片？",
          en: "I borrowed the loom to explain the Engine: a punched card lifts a warp, just as an instruction changes a symbol. The loom does not understand a flower, yet weaves one. Which part of your idea could become a card?",
        },
        mood: "amused",
        factId: "ada-3",
        followUps: [
          { zh: "打孔卡片怎么变成电脑？", en: "How did cards become computers?" },
          { zh: "为什么用织机打比方？", en: "Why the loom metaphor?" },
          { zh: "带我去织造工坊。", en: "Take me to the weaving studio." },
        ],
      },
      {
        keys: ["父亲", "拜伦", "father", "byron", "母亲", "mother", "家庭"],
        text: {
          zh: "我从未见过他。母亲用数学来约束我所谓的“不稳定”，结果数学成了我的想象力最锋利的工具。被安排的路，也能走出自己的样子。你的路是谁安排的？",
          en: "I never met him. My mother used mathematics to steady what she called my instability; it became the sharpest tool of my imagination. An arranged road can still be walked in your own way. Who arranged yours?",
        },
        mood: "melancholy",
        followUps: [
          { zh: "您恨过母亲吗？", en: "Did you resent your mother?" },
          { zh: "诗和数学冲突吗？", en: "Do poetry and maths conflict?" },
          { zh: "您最骄傲的是什么？", en: "What are you proudest of?" },
        ],
      },
      {
        keys: ["想法", "步骤", "idea", "step", "太多", "混乱", "怎么开始"],
        text: {
          zh: "把想法写成三步：输入是什么，允许它做什么，结果怎么判断。写不出来，说明它还是情绪，不是设计。我们先写第一步：你手上这件事的“输入”是什么？",
          en: "Write the idea as three steps: what goes in, what it is allowed to do, how you judge the result. If you cannot, it is still a mood, not a design. Step one: what is the input of the thing in your hands?",
        },
        mood: "curious",
        factId: "ada-1",
        followUps: [
          { zh: "如果输入说不清呢？", en: "What if I cannot name the input?" },
          { zh: "所有事都能写成步骤吗？", en: "Can everything be written as steps?" },
          { zh: "帮我把它写成算法。", en: "Help me turn it into an algorithm." },
        ],
      },
    ],
    fallback: {
      text: {
        zh: "先定义输入，再定义你允许它做什么。别急着要结果——结果是规则的回声。你这件事的“输入”是什么？",
        en: "Define the input, then what you permit it to do. Do not rush the result — a result is the echo of a rule. What is the input of your problem?",
      },
      mood: "curious",
      followUps: [
        { zh: "规则从哪里来？", en: "Where do the rules come from?" },
        { zh: "想象力和逻辑能共存吗？", en: "Can imagination live with logic?" },
        { zh: "给我看一张卡片。", en: "Show me a card." },
      ],
    },
  },

  artisan: {
    beats: [
      {
        keys: ["蜀锦", "锦", "brocade", "贵", "expensive", "丝绸", "silk", "锦官"],
        text: {
          zh: "一匹锦贵，不在丝，在时间。经线要理齐，花本要记熟，断一次线就拆一段。你看见的是花样，我看见的是几十天的手。你愿意为一件东西等多久？",
          en: "A bolt is precious not for its silk but for its time. The warp must be squared, the pattern book memorised, and one broken thread can undo a stretch. You see a motif; I see weeks of hands. How long would you wait for a thing?",
        },
        mood: "warm",
        factId: "art-1",
        followUps: [
          { zh: "锦官城是什么地方？", en: "What was Jinguan City?" },
          { zh: "织一匹要多长时间？", en: "How long does one bolt take?" },
          { zh: "蜀锦卖到哪里？", en: "Where was Shu brocade sold?" },
        ],
      },
      {
        keys: ["断线", "broken", "thread", "失败", "fail", "错"],
        text: {
          zh: "断线就接，接不好就拆回去。织机没有“撤销”，只有倒着走一遍。手上记住的，比嘴上懂得的牢。你最近哪一件事，需要拆回去重来？",
          en: "A broken thread is spliced; a bad splice is unwoven. The loom has no undo — only walking backwards. What the hands remember outlasts what the mouth understands. What in your life needs unweaving?",
        },
        mood: "warm",
        followUps: [
          { zh: "怎么判断该不该拆？", en: "How do you know when to undo?" },
          { zh: "错了会浪费很多吗？", en: "Is a mistake expensive?" },
          { zh: "您织坏过多少匹？", en: "How many bolts have you ruined?" },
        ],
      },
      {
        keys: ["织机", "算盘", "loom", "abacus", "机器", "machine", "难"],
        text: {
          zh: "织机难在手要等心，算盘难在心要等手。都是把一件事拆成能重复的小步。花本记的不是花，是顺序；顺序对了，花自己会出来。你想织给谁？",
          en: "The loom is hard because the hand must wait for the mind; the abacus, because the mind must wait for the hand. Both break a task into repeatable steps. The pattern book records not the flower but the order; get the order right and the flower appears. Who is your cloth for?",
        },
        mood: "inspired",
        factId: "art-3",
        followUps: [
          { zh: "花本是什么？", en: "What is a pattern book?" },
          { zh: "这和打孔卡片像吗？", en: "Is it like a punch card?" },
          { zh: "带我去织造工坊。", en: "Take me to the weaving studio." },
        ],
      },
      {
        keys: ["虚构", "真实", "fictional", "genuine", "authentic", "real historical", "real person", "历史", "谁"],
        text: {
          zh: "我是阿锦，一个虚构的人。有人把我从汉代的作坊里写出来，让我替那些没有留下名字的织工说话。我的话不是史料，但我手里的活计是真的。你想问哪一件？",
          en: "I am A-Jin, a fictional person. Someone wrote me out of a Han workshop so that weavers who left no names might speak. My words are not a historical source, but the craft in my hands is real. What would you ask?",
        },
        mood: "warm",
        followUps: [
          { zh: "汉代的织工真实生活如何？", en: "What was a Han weaver's real life like?" },
          { zh: "您最想留下什么？", en: "What do you most want to leave behind?" },
          { zh: "虚构人物也有用吗？", en: "Can a fictional persona be useful?" },
        ],
      },
    ],
    fallback: {
      text: {
        zh: "先别问好不好看。把手放上去，摸摸经线的松紧，再说话。太紧会断，太松会散——人和事都是这样。",
        en: "Do not ask whether it is beautiful yet. Put your hand on it, feel the tension of the warp, then speak. Too tight and it snaps; too loose and it falls apart. People and work are the same.",
      },
      mood: "curious",
      followUps: [
        { zh: "怎么找到合适的松紧？", en: "How do you find the right tension?" },
        { zh: "您会收徒弟吗？", en: "Would you take a student?" },
        { zh: "给我看您的花本。", en: "Show me your pattern book." },
      ],
    },
  },
};

const GROUP_BEATS: GroupBeat[] = [
  {
    keys: ["loom", "weaving", "punched", "stored program", "stored-program", "织机", "提花", "打孔", "穿孔", "存储程序"],
    lines: [
      { personaId: "ada", text: {
        zh: "像，但不是同一种机器。穿孔卡把操作从外面送进去；存储程序计算机把指令放进内存。别把一叠卡片都叫作电脑。",
        en: "Related ideas, different machines. Punched cards feed operations from outside; a stored-program computer keeps instructions in memory. A deck of cards is not, by itself, a computer.",
      } },
      { personaId: "artisan", text: {
        zh: "你管它叫指令，我管它叫该提哪根线。相像的地方是重复；不同的地方，得看机器怎么记。别说我的织机就是你的祖母。",
        en: "You call it an instruction; I call it which thread to lift. Repetition is the resemblance. How it remembers is the difference. Do not turn my loom into your grandmother.",
      } },
      { personaId: "ada", text: {
        zh: "这句反对我收下。比较能帮助理解，却不能证明直接传承。你能在工坊里指出，哪一行决定下一次提经吗？",
        en: "Objection accepted. A comparison can teach a mechanism without proving direct transmission. In our workshop, which row decides the next lift?",
      } },
    ],
    fact: { personaId: "ada", factId: "ada-cards-1836" },
    followUps: [
      { zh: "带我试试织造工坊。", en: "Let me try the weaving workshop." },
      { zh: "卡片怎样控制提经？", en: "How does a card control a warp lift?" },
      { zh: "比较和传承有什么区别？", en: "How does comparison differ from transmission?" },
    ],
  },
  {
    keys: ["ai", "人工智能", "机器", "computer", "algorithm", "算法", "程序", "模型"],
    lines: [
      {
        personaId: "confucius",
        text: {
          zh: "机器能算，未必能“敬”。你们让它替你们看人，它看得见吗？",
          en: "A machine may calculate, but can it show respect? You let it look at people in your place — can it see them?",
        },
      },
      {
        personaId: "ada",
        text: {
          zh: "它能执行你写下的规则，包括你写错的规则。别把责任也交给它。",
          en: "It will execute the rules you write — including the wrong ones. Do not hand over responsibility as well.",
        },
      },
      {
        personaId: "napoleon",
        text: {
          zh: "我只问一句：谁来付算力，谁来签命令？",
          en: "One question: who pays for the compute, and who signs the order?",
        },
      },
    ],
    fact: { personaId: "ada", factId: "ada-notoriginate" },
    followUps: [
      { zh: "机器会取代老师吗？", en: "Will machines replace teachers?" },
      { zh: "谁该为算法的错误负责？", en: "Who answers for a bad algorithm?" },
      { zh: "你们会用它做什么？", en: "What would you use it for?" },
    ],
  },
  {
    keys: ["战争", "war", "冲突", "conflict", "和平", "peace"],
    lines: [
      {
        personaId: "confucius",
        text: {
          zh: "先正名。多数争斗，是把“我想要”说成了“我应该”。",
          en: "Rectify the names first. Most quarrels are “I want” dressed as “I ought”.",
        },
      },
      {
        personaId: "napoleon",
        text: {
          zh: "名分不能当饭吃。补给线一断，道理就哑了。",
          en: "Names do not feed an army. Cut the supply line and the principles go quiet.",
        },
      },
      {
        personaId: "dufu",
        text: {
          zh: "你们争的是输赢，我记的是谁家的屋顶被掀了。",
          en: "You argue victory. I record whose roof was torn off.",
        },
      },
    ],
    fact: { personaId: "dufu", factId: "du-3" },
    followUps: [
      { zh: "战争有正义的一方吗？", en: "Can a war have a just side?" },
      { zh: "怎么避免冲突？", en: "How is conflict avoided?" },
      { zh: "普通人能做什么？", en: "What can an ordinary person do?" },
    ],
  },
  {
    keys: ["食物", "吃", "food", "eat", "食堂", "饭", "meal"],
    lines: [
      {
        personaId: "ibnbattuta",
        text: {
          zh: "先看市场。一个地方的人怎么买盐，比他们怎么谈哲学更能说明问题。",
          en: "Look at the market. How a place buys salt explains more than how it talks philosophy.",
        },
      },
      {
        personaId: "napoleon",
        text: {
          zh: "行军汤：盐、洋葱、硬面包。比某些将军可靠。",
          en: "Marching soup: salt, onion, hard bread. More reliable than some generals.",
        },
      },
      {
        personaId: "artisan",
        text: {
          zh: "我织一匹锦的工钱，能买几斗米，我记得清楚。别小看账。",
          en: "I remember exactly how many measures of rice one bolt buys. Never sneer at an account.",
        },
      },
    ],
    fact: { personaId: "napoleon", factId: "nap-3" },
    followUps: [
      { zh: "食物能代表文明吗？", en: "Can food represent a civilisation?" },
      { zh: "你们最想念什么味道？", en: "Which taste do you miss most?" },
      { zh: "吃得简单就低一等吗？", en: "Is simple food lesser?" },
    ],
  },
  {
    keys: ["时间", "时代", "time", "century", "世纪", "历史", "history"],
    lines: [
      {
        personaId: "dufu",
        text: {
          zh: "我的时代在诗里，不在年表里。年表只写谁登基，诗里才有谁在哭。",
          en: "My age lives in poems, not in chronologies. Annals record who took the throne; poems record who wept.",
        },
      },
      {
        personaId: "ibnbattuta",
        text: {
          zh: "时间不是直线。你走一趟远路，回来时，故乡已经比你老了。",
          en: "Time is not a straight line. Take a long road home and your hometown will have aged more than you.",
        },
      },
      {
        personaId: "ada",
        text: {
          zh: "若把世纪看成卡片，每一代只打几个孔。后人读到的，是我们没打的那些孔。",
          en: "Think of centuries as cards: each generation punches a few holes. What later readers notice is what we did not punch.",
        },
      },
    ],
    fact: { personaId: "ibnbattuta", factId: "ibn-1" },
    followUps: [
      { zh: "历史会被遗忘吗？", en: "Will history be forgotten?" },
      { zh: "你们羡慕彼此的时代吗？", en: "Do you envy each other's age?" },
      { zh: "什么值得被记住？", en: "What deserves remembering?" },
    ],
  },
  {
    keys: ["后人", "未来", "future", "年轻人", "next generation", "advice"],
    lines: [
      {
        personaId: "ada",
        text: {
          zh: "我给未来写过注。你们读的时候，别只读结论，读我为什么这样想。",
          en: "I wrote notes for the future. When you read them, do not read only the conclusions — read why I thought so.",
        },
      },
      {
        personaId: "confucius",
        text: {
          zh: "后人若只背我们的话，不追问，我们便白说了。",
          en: "If later generations only recite us and never ask again, we have spoken in vain.",
        },
      },
      {
        personaId: "artisan",
        text: {
          zh: "我的名字没留下，活计留下了。你们也一样，做的东西会替你们说话。",
          en: "My name was not kept; my work was. Yours will speak for you too.",
        },
      },
    ],
    followUps: [
      { zh: "你们希望我们怎么读历史？", en: "How should we read history?" },
      { zh: "我们这代人最大的误解是什么？", en: "What do we misunderstand most?" },
      { zh: "给年轻人一句忠告。", en: "One piece of advice for the young." },
    ],
  },
];

const GROUP_FALLBACK: GroupBeat = {
  lines: [
    {
      personaId: "confucius",
      text: {
        zh: "先别急着站队，把问题说清楚。你要问的是事实，还是立场？",
        en: "Do not pick a side yet. Clarify the question: are you asking about a fact, or a position?",
      },
    },
    {
      personaId: "ibnbattuta",
      text: {
        zh: "我来补一句：你住的那条街，早上第一个开门的是谁？",
        en: "Let me add: on your street, who opens first in the morning?",
      },
    },
    {
      personaId: "ada",
      text: {
        zh: "把问题写成步骤，答案会自己显出形状。",
        en: "Write the question as steps and the answer will take shape.",
      },
    },
  ],
  followUps: [
    { zh: "你们先别争，举个例子。", en: "Stop arguing and give me an example." },
    { zh: "这件事在您的时代也发生吗？", en: "Did this happen in your time too?" },
    { zh: "你们各自最在意什么？", en: "What does each of you care about most?" },
  ],
};

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Scores one beat against the user's message.
 * Latin keys match at word boundaries (short keys must be exact words, so
 * "ai" no longer matches "said"); Chinese keys match as substrings.
 */
function scoreBeat(keys: string[] | undefined, text: string): number {
  if (!keys) return 0;
  const lower = text.toLowerCase();
  let score = 0;
  for (const key of keys) {
    if (/^[a-z0-9\s]+$/i.test(key)) {
      const exact = escapeRe(key);
      const stem = key.endsWith("e") ? `|${escapeRe(key.slice(0, -1))}ing` : "";
      const re = new RegExp(
        `\\b(?:${exact}${key.length <= 3 ? "" : "(?:s|es|ed|ing|er|ers|ly|ion|ions|al)?"}${key.length <= 3 ? "" : stem})\\b`,
        "gi",
      );
      const hits = lower.match(re);
      if (hits) score += hits.length;
    } else if (lower.includes(key.toLowerCase())) {
      score += 1;
    }
  }
  return score;
}

function matchBeat<T extends { keys?: string[] }>(beats: T[], text: string): T | null {
  let best: T | null = null;
  let bestScore = 0;
  for (const beat of beats) {
    const s = scoreBeat(beat.keys, text);
    if (s > bestScore) {
      best = beat;
      bestScore = s;
    }
  }
  return best;
}

function factCardFrom(personaId: PersonaId, factId: string | undefined, lang: Lang) {
  if (!factId) return undefined;
  const fact = PERSONA_MAP[personaId].facts.find((f) => f.id === factId);
  if (!fact) return undefined;
  return {
    title: fact.title[lang],
    body: fact.body[lang],
    year: fact.year,
    sourceNote: fact.sourceNote?.[lang],
  };
}

export function scriptedScenario(
  target: "group" | PersonaId,
  userText: string,
  lang: Lang,
  history: ChatTurnInput[] = [],
): ChatResult | undefined {
  // Exact scripted choices continue a scenario only when the preceding turns agree.
  // History stays request-local; reset-safe conversation state remains in the store.
  const turns = history.filter((turn) => turn.role === "user");
  if (!turns.length || turns.at(-1)?.text !== userText) turns.push({ role: "user", text: userText });
  for (const scenario of SCENARIOS.filter((s) => s.personaId === target)) {
    for (let i = 0; i < scenario.steps.length; i += 2) {
      const sequence = scenario.steps.filter((step, index) => index <= i && step.role === "user");
      const recent = turns.slice(-sequence.length);
      if (recent.length !== sequence.length || !sequence.every((step, j) =>
        [step.text.zh, step.text.en].some((line) => normalizeLine(line) === normalizeLine(recent[j].text)))) continue;
      const step = scenario.steps[i + 1];
      const next = scenario.steps[i + 2];
      return {
        speakerId: target, reply: step.text[lang], translation: step.gloss?.[lang],
        mood: step.mood ?? "amused", source: "scripted",
        contextCard: step.factId ? toContextCard(fact(step.factId), lang) : undefined,
        followUps: (next ? [next.text, ...scenario.followUps.slice(0, 2)] : scenario.followUps).map((line) => line[lang]),
      };
    }
  }
  return undefined;
}

export function scriptedChat(
  target: "group" | PersonaId,
  userText: string,
  lang: Lang,
  history: ChatTurnInput[] = [],
): ChatResult {
  const scenario = scriptedScenario(target, userText, lang, history);
  if (scenario) return scenario;
  const identityQuestion = target === "artisan" && /虚构|真实|\b(?:fictional|genuine|authentic|real (?:historical|person))\b/i.test(userText);
  const misunderstanding = identityQuestion ? undefined : findMisunderstanding(target, userText, lang);
  if (misunderstanding) return toChatResult(misunderstanding, lang);
  if (target === "group") {
    const beat = matchBeat(GROUP_BEATS, userText) ?? GROUP_FALLBACK;
    const reply = beat.lines
      .map((line) => `${PERSONA_MAP[line.personaId].name[lang]} — ${line.text[lang]}`)
      .join("\n");
    return {
      speakerId: "group",
      reply,
      mood: "amused",
      contextCard: beat.fact
        ? factCardFrom(beat.fact.personaId, beat.fact.factId, lang)
        : undefined,
      followUps: beat.followUps.map((f) => f[lang]),
      source: "scripted",
    };
  }

  const script = SCRIPTED[target];
  const beat = matchBeat(script.beats, userText) ?? script.fallback;
  return {
    speakerId: target,
    reply: beat.text[lang],
    translation: beat.gloss?.[lang],
    mood: beat.mood,
    contextCard: factCardFrom(target, beat.factId, lang),
    followUps: beat.followUps.map((f) => f[lang]),
    source: "scripted",
  };
}

/* ------------------------------------------------------------------ studio */

const STUDIO_COPY: Record<
  PersonaId,
  { coach: L; concrete: L; thin: L; voice: L }
> = {
  confucius: {
    coach: {
      zh: "别急着给结论。让一个动作先说话，读者会自己走到你的道理前面。",
      en: "Do not rush to the moral. Let one action speak first, and the reader will arrive at the meaning ahead of you.",
    },
    concrete: {
      zh: "那个动作已经有了，很好；把它放在开头，比解释更有力。",
      en: "The gesture is already there; move it to the opening and it will say more than an explanation.",
    },
    thin: {
      zh: "现在还像解释，不像对话。加一个具体的“递、让、等、问”，让人物动起来。",
      en: "This still explains rather than converses. Add one concrete gesture (handing over, yielding, waiting, asking) so the people move.",
    },
    voice: {
      zh: "“子曰”不是格言堆叠，而是一问一答之间的停顿。",
      en: "“The Master said” is not a stack of maxims; it lives in the pause between a question and an answer.",
    },
  },
  napoleon: {
    coach: {
      zh: "法令不是愿望清单。删掉形容词，留下动词和代价。",
      en: "A decree is not a wish list. Delete the adjectives and keep the verbs and the cost.",
    },
    concrete: {
      zh: "措施写得干净；把代价再具体到人和钱，它就成立了。",
      en: "The measures are clean. Make the cost concrete in people and money and it holds.",
    },
    thin: {
      zh: "措施有了，但缺一条真实的代价。没有代价的法令，没人执行。",
      en: "There are measures but no real cost. A decree without a cost is never enforced.",
    },
    voice: {
      zh: "公报不解释动机，只宣布后果。句号要短。",
      en: "A bulletin does not explain motives; it announces consequences. Keep the full stops short.",
    },
  },
  dufu: {
    coach: {
      zh: "把手收回来一点。最后一行不要替读者说出情绪。",
      en: "Pull your hand back a little. Do not let the last line name the feeling for the reader.",
    },
    concrete: {
      zh: "物件选得准；试着让最后一行落在动作上，而不是感受上。",
      en: "The object is well chosen. Try letting the last line land on an action rather than a feeling.",
    },
    thin: {
      zh: "抽象词太多了。换成一盏灯、一层水汽、一个没关紧的门。",
      en: "Too many abstract words. Swap one for a lamp, a film of vapour, a door left unlatched.",
    },
    voice: {
      zh: "悲悯不是喊出来的，是让细节自己发冷。",
      en: "Compassion is not declared; you let the detail grow cold on its own.",
    },
  },
  ibnbattuta: {
    coach: {
      zh: "把“我以为”留在最后。先让市场和气味说话。",
      en: "Save “I assumed” for the end. Let the market and its smells speak first.",
    },
    concrete: {
      zh: "气味和价格都到位了；结尾再退一步，承认你原先看错了什么。",
      en: "The smell and the price are both there. Step back at the end and admit what you first misread.",
    },
    thin: {
      zh: "还像游记简介。加一个气味、一个数字，再写你怎么闹了笑话。",
      en: "It still reads like a guidebook. Add one smell, one number, and the joke you became.",
    },
    voice: {
      zh: "旅行者先问市价，再谈风景。",
      en: "A traveller asks the price first and admires the view second.",
    },
  },
  ada: {
    coach: {
      zh: "把心意翻译成条件和顺序。不能重复的，是情绪，不是设计。",
      en: "Translate the intention into conditions and order. What cannot be repeated is a mood, not a design.",
    },
    concrete: {
      zh: "步骤清楚；再补一句：什么情况下它必须停下来。",
      en: "The steps are clear. Add one line: under what condition must it stop.",
    },
    thin: {
      zh: "意图太散。先写输入，再写允许的动作，最后写如何判断结果。",
      en: "The intention is scattered. Write the input, then the permitted actions, then how the result is judged.",
    },
    voice: {
      zh: "精确不排斥诗意，但诗意必须可以被执行。",
      en: "Precision does not exclude poetry, but the poetry must be executable.",
    },
  },
  artisan: {
    coach: {
      zh: "先定经线，再谈花纹。心意若说不清，就从一根线开始。",
      en: "Set the warp before the pattern. If the intention will not come clear, begin with one thread.",
    },
    concrete: {
      zh: "给的对象很清楚；再说明哪一段留白是给对方的。",
      en: "It is clear whom this is for. Now say which stretch of plain cloth is left for them.",
    },
    thin: {
      zh: "现在只有愿望，没有花本。写清先抬哪几根经线，纹样才会出现。",
      en: "There is a wish here but no pattern book. Write which warps lift first and the motif will appear.",
    },
    voice: {
      zh: "手记得的，比嘴懂得的牢。",
      en: "What the hands remember outlasts what the mouth understands.",
    },
  },
};

function lengthScore(text: string) {
  const n = text.replace(/\s/g, "").length;
  if (n < 15) return 58;
  if (n < 30) return 66;
  if (n < 60) return 74;
  if (n < 140) return 82;
  return 78;
}

export function scriptedStudio(
  persona: Persona,
  draft: string,
  lang: Lang,
): StudioFeedback {
  const copy = STUDIO_COPY[persona.id];
  const zh = lang === "zh";
  const chars = draft.replace(/\s/g, "").length;
  const lower = draft.toLowerCase();

  let bonus = 0;

  const hasDigit = /\d/.test(draft);
  const hasConcrete =
    /[，。].{0,6}(灯|水|手|门|碗|雨|线|盐|面包|桌|杯|鞋|窗|伞|菜|汤)/.test(draft) ||
    /\b(lamp|rain|door|cup|bowl|thread|salt|bread|window|stair|bag|light|leaf)\b/i.test(draft);
  if (hasDigit || hasConcrete) {
    bonus += 6;
  }

  if (persona.id === "napoleon") {
    const measures = (lower.match(/第[一二三]条|article\s*(i{1,3}|[123])/g) || []).length;
    if (measures >= 3) bonus += 8;
    if (/代价|cost/.test(lower)) bonus += 6;
  }
  if (persona.id === "dufu") {
    const lines = draft.split("\n").filter((l) => l.trim()).length;
    if (lines === 3) bonus += 10;
    if (/悲伤|孤独|sad|lonely/i.test(draft)) bonus -= 8;
  }
  if (persona.id === "confucius") {
    if (/[？?]/.test(draft)) bonus += 4;
    if (/(递|让|等|问|hand|yield|wait|ask)/i.test(draft)) bonus += 6;
  }
  if (persona.id === "ibnbattuta") {
    if (/\d|块|元|price|yuan|dollar|cents/i.test(draft)) bonus += 5;
    if (/(以为|原以为|assumed|thought|i was wrong)/i.test(draft)) bonus += 5;
  }

  const base = lengthScore(draft) + bonus;
  const score = Math.max(52, Math.min(94, base));

  const specificityComment = zh
    ? chars < 30
      ? copy.thin.zh
      : hasDigit || hasConcrete
        ? copy.concrete.zh
        : copy.voice.zh
    : chars < 30
      ? "Still a sketch. Add one concrete object before asking for meaning."
      : hasDigit || hasConcrete
        ? "That concrete detail is doing real work. Keep it and cut one abstraction."
        : "The voice is close. Give it one object to hold.";

  const constraintComment = (() => {
    if (persona.id === "dufu") {
      const lines = draft.split("\n").filter((l) => l.trim()).length;
      return lines === 3
        ? zh
          ? "三行成立，结构干净。"
          : "Three lines — the structure holds."
        : zh
          ? "不是三行。数一数，再删。"
          : "Not three lines. Count, then cut.";
    }
    if (persona.id === "napoleon") {
      const measures = (lower.match(/第[一二三]条|article\s*(i{1,3}|[123])/g) || []).length;
      if (measures < 3) {
        return zh ? "措施不足三条，或编号不清。" : "Fewer than three clear measures.";
      }
      return /代价|cost/.test(lower)
        ? zh
          ? "三条措施与代价都写到了，可以执行。"
          : "Three measures and a cost — this could be enforced."
        : zh
          ? "缺一条代价。没有代价的法令不会被执行。"
          : "No cost named. A decree without a cost is not enforced.";
    }
    if (persona.id === "confucius") {
      const gesture = /(递|让|等|问|hand|yield|wait|ask)/i.test(draft);
      return gesture
        ? zh
          ? "动作出现了，结尾也留了问。"
          : "A gesture appears, and the ending leaves a question."
        : zh
          ? "还缺一个具体动作：递、让、等、问。"
          : "Add one gesture: hand over, yield, wait, ask.";
    }
    if (persona.id === "ibnbattuta") {
      return /(以为|原以为|assumed|thought|i was wrong)/i.test(draft)
        ? zh
          ? "结尾承认了误解，这是旅行者的诚实。"
          : "The ending admits a misjudgement — that is a traveller's honesty."
        : zh
          ? "结尾还没有承认误解。"
          : "The ending does not yet admit a misjudgement.";
    }
    if (persona.id === "ada") {
      return /(第一步|首先|步骤|如果|step \d|first,|if )/i.test(draft)
        ? zh
          ? "步骤有了顺序。再写清它什么时候必须停。"
          : "The steps have an order. Now say when it must stop."
        : zh
          ? "还没有写成可以重复的步骤。"
          : "Not yet written as repeatable steps.";
    }
    return /(给|为|送|for |gift)/i.test(draft)
      ? zh
        ? "看得出这是为谁织的。"
        : "It is clear whom this is woven for."
      : zh
        ? "还不知道这块锦是给谁的。"
        : "It is not yet clear who this cloth is for.";
  })();

  const criteria = RUBRIC[persona.id].map((label, i) => ({
    label: label[lang],
    score: Math.max(45, Math.min(96, score + (i === 0 ? 2 : i === 2 ? -3 : 0))),
    comment:
      i === 0 ? specificityComment : i === 1 ? constraintComment : copy.voice[lang],
  }));

  return {
    score,
    verdict: zh
      ? `${persona.name.zh}读完了，停了一下。“${draft.slice(0, 12)}……”这个开头值得留下。`
      : `${persona.name.en} reads it, pauses. “${draft.slice(0, 14)}…” That opening is worth keeping.`,
    criteria,
    coachNote: copy.coach[lang],
    revision: persona.challenge?.example[lang] ?? "",
    source: "scripted",
  };
}
