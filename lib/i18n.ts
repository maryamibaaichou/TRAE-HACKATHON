import type { L, Lang } from "@/lib/types";

/** Pick the active language from a bilingual pair. */
export const pick = (value: L, lang: Lang) => value[lang];

type Dict = Record<string, L>;

export const UI: Dict = {
  learningHeading: { zh: "让历史成为你能追问的对话", en: "History you can question" },
  learningPurpose: { zh: "向六位故人提一个今天的问题，对照史料看他们为何意见不同，再一起做一件作品。", en: "Ask six historical voices a modern question, compare their answers with referenced history, then make something together." },
  learningDiscover: { zh: "看动态与依据", en: "Explore the evidence" },
  learningConnect: { zh: "比较不同观点", en: "Compare perspectives" },
  learningCreate: { zh: "做出自己的作品", en: "Make an artefact" },
  startQuestion: { zh: "从一个问题开始", en: "Start with a question" },
  discoveryCount: { zh: "10 个故事，点开探索", en: "10 stories to explore" },
  discoveryIndexHint: { zh: "选一个问题，比较不同文明的线索，再动手试试。", en: "Choose a question, compare evidence across cultures, then try a small activity." },
  discoveries: { zh: "跨越文明的小发现", en: "Discoveries across cultures" },
  discoveryQuestion: { zh: "想一想", en: "Consider" },
  discoveryTask: { zh: "动手试试", en: "Try it" },
  sourceReference: { zh: "查看参考资料", en: "Open reference" },
  appName: { zh: "时空知己", en: "TimeBridge" },
  appLatin: { zh: "TIMEBRIDGE", en: "时空知己" },
  tagline: {
    zh: "历史没有边界",
    en: "History without borders",
  },
  navDiscover: { zh: "发现", en: "Discover" },
  navConnect: { zh: "对话", en: "Connect" },
  navCreate: { zh: "共创", en: "Create" },
  track: { zh: "屏幕里的故人", en: "The People on the Screen" },
  disclaimerShort: {
    zh: "历史对话为虚构再创作 · 史实卡片标注依据",
    en: "Fictional historical dialogue · curated references",
  },
  disclaimerLong: {
    zh: "本产品中的历史人物对话均为虚构再创作，用于教育与想象，不代表史实原话。每张史实卡片标注依据类型；我们不伪造史料出处。",
    en: "All conversations with historical figures are fictional reinterpretations for education and imagination — not their actual words. Every fact card names its kind of basis; we never invent sources.",
  },
  language: { zh: "语言", en: "Language" },
  switchTo: { zh: "EN", en: "中文" },

  discoverTitle: { zh: "发现", en: "Discover" },
  discoverSub: {
    zh: "跨越两千余年的动态。点赞、追问，或者只是看看他们在想什么。",
    en: "More than two millennia of moments. Like, ask, or simply see what they are thinking.",
  },
  contextCard: { zh: "史实卡片", en: "Fact card" },
  likes: { zh: "次共鸣", en: "resonances" },
  comments: { zh: "条回应", en: "replies" },
  openChat: { zh: "与 TA 对话", en: "Talk to them" },
  openStudio: { zh: "进入共创", en: "Enter the studio" },
  todayInHistory: { zh: "今日 · 时空座标", en: "Today · coordinates" },
  feedEnd: { zh: "长桌的尽头还有一位织工。", en: "At the end of the table, a weaver is still working." },

  connectTitle: { zh: "对话", en: "Connect" },
  connectSub: {
    zh: "私聊，或把六个人请到一张长桌上。误会也是史料的一部分。",
    en: "Speak privately, or seat all six at one long table. Misunderstanding is part of the record too.",
  },
  conversations: { zh: "会话", en: "Conversations" },
  groupRoom: { zh: "跨越时空的会客厅", en: "The Room Across Centuries" },
  groupSub: { zh: "六人 · 两千余年", en: "Six voices · more than two millennia" },
  dmSub: { zh: "私聊", en: "Direct" },
  typeMessage: { zh: "写下你的问题……", en: "Write your question…" },
  send: { zh: "发送", en: "Send" },
  thinking: { zh: "正在从另一个世纪回信", en: "A reply is crossing centuries" },
  memory: { zh: "时空记忆", en: "Memory across time" },
  memoryEmpty: {
    zh: "你们还没有共同的记忆。告诉 TA 你的名字、你在意的事。",
    en: "No shared memory yet. Tell them your name, or what you care about.",
  },
  memoryHint: {
    zh: "这些细节保存在你的浏览器里，并随后续请求发送给模型；你可以随时清空。",
    en: "Saved in this browser and sent to the model with later requests. You can clear them at any time.",
  },
  memoryClear: { zh: "清空记忆", en: "Clear memory" },
  memorySaved: { zh: "已记住", en: "Remembered" },
  starters: { zh: "可以从这里开始", en: "Ways in" },
  scripted: { zh: "剧本演示模式", en: "Scripted demo" },
  live: { zh: "实时推理", en: "Live inference" },
  scriptedNote: {
    zh: "实时模型当前不可用，此回复来自预设情景脚本；史实卡片取自整理的人物资料。",
    en: "Live inference is unavailable for this reply. It uses a scripted scenario and curated historical context.",
  },
  liveNote: {
    zh: "回复由共享 AI 引擎实时生成，围绕人物设定与下方史实卡片。",
    en: "Replies are generated live by the shared AI engine, grounded in the persona and the fact cards below.",
  },
  memoryRecall: { zh: "它记得", en: "They remember" },
  you: { zh: "你", en: "You" },
  newConversation: { zh: "新对话", en: "New conversation" },
  clearChat: { zh: "重开这段对话", en: "Restart conversation" },
  historicalContext: { zh: "此刻的历史", en: "The history here" },
  followUps: { zh: "追问", en: "Follow up" },

  createTitle: { zh: "共创", en: "Create" },
  createSub: {
    zh: "六个互动工坊：伦理、策略、诗歌、旅行、指令与织造。每个选择，都留下一个可以解释的作品。",
    en: "Six interactive workshops: ethics, strategy, poetry, travel, code and weaving. Make choices, create an artefact, and explain what changed.",
  },
  chooseGuide: { zh: "选择一位共作者", en: "Choose a co-author" },
  textTrack: { zh: "文字工坊", en: "Writing studio" },
  weavingTrack: { zh: "织造工坊", en: "Weaving studio" },
  brief: { zh: "任务", en: "The brief" },
  constraints: { zh: "约束", en: "Constraints" },
  starterLine: { zh: "起句", en: "Opening line" },
  yourDraft: { zh: "你的草稿", en: "Your draft" },
  draftPlaceholder: { zh: "在这里写。先写具体的东西，再谈意义……", en: "Write here. Start with something concrete; meaning can follow." },
  useStarter: { zh: "采用起句", en: "Use opening" },
  submitDraft: { zh: "请 TA 点评", en: "Ask for critique" },
  reviewing: { zh: "正在读你的字", en: "Reading your lines" },
  feedback: { zh: "共作者点评", en: "Co-author's critique" },
  score: { zh: "总评", en: "Score" },
  coachNote: { zh: "一句点拨", en: "One note" },
  revision: { zh: "改写示范", en: "A revision" },
  tryAgain: { zh: "再写一版", en: "Write another" },
  example: { zh: "示例", en: "Example" },
  emptyDraft: { zh: "先写两行，再请 TA 读。", en: "Write a couple of lines first." },
  studioScripted: { zh: "演示评审", en: "Demo critique" },

  intention: { zh: "一句心意", en: "One intention" },
  intentionPlaceholder: { zh: "例如：给要远行的朋友织一段锦，愿他路上有灯。", en: "e.g. a brocade for a friend leaving — may there be a lamp on the road." },
  warp: { zh: "经线", en: "Warp" },
  weft: { zh: "纬线", en: "Weft" },
  motif: { zh: "母题", en: "Motif" },
  palette: { zh: "丝色", en: "Silk palette" },
  weave: { zh: "上机", en: "Weave it" },
  weaving: { zh: "正在穿线", en: "Threading the loom" },
  punchCards: { zh: "打孔卡片", en: "Punch cards" },
  liftPlan: { zh: "提经顺序", en: "Lift plan" },
  inscription: { zh: "织物上的话", en: "Inscription" },
  machineLine: { zh: "留给机器的一句话", en: "A line for the machine" },
  machineLinePlaceholder: { zh: "例如：请把这段纹样，织给一百年后的人。", en: "e.g. weave this pattern for someone a century from now." },
  weavingNoteAda: {
    zh: "每一列是一次“若……则抬起”。改变经线数量，卡片宽度随之改变；这就是可配置的指令。",
    en: "Each column is an if-then lift. Change the warp count and the card width changes — this is instruction, made configurable.",
  },
  weavingNoteArtisan: {
    zh: "经线定了路，花本定了话。断线不必怕，拆回去，从那一根重来。",
    en: "The warp sets the road, the pattern book the words. A broken thread is no disaster — unweave to it and begin again.",
  },
  cardsExplainer: {
    zh: "打孔位置 = 抬起这根经线。把“花本”读成一串 0 与 1，可以帮助理解十九世纪初雅卡尔装置的控制思路；它并非存储程序计算机。",
    en: "A punched hole means “lift this warp”. Read the pattern book as 0s and 1s and you can explore early nineteenth-century Jacquard control; this is not a stored-program computer.",
  },
  loomExplainer: {
    zh: "综片与花本预先记录提经顺序，纹样因此可以重复，而不必每次重画。",
    en: "Heddles and the pattern book record the lifting order in advance, so the motif can repeat without being redrawn.",
  },
  downloadPattern: { zh: "保存纹样", en: "Save pattern" },
  motifCloud: { zh: "云气", en: "Cloud" },
  motifLozenge: { zh: "菱格", en: "Lozenge" },
  motifBird: { zh: "对鸟", en: "Paired birds" },
  motifWave: { zh: "水波", en: "Wave" },
  motifStar: { zh: "星纹", en: "Stars" },
  shuffle: { zh: "换一版", en: "Another version" },

  fictionalTag: { zh: "虚构再创作", en: "Fictional" },
  historicalTag: { zh: "历史人物", en: "Historical figure" },
  personaFictionalNote: {
    zh: "虚构人物，代表汉代成都织工群体。",
    en: "A fictional persona representing Han-era Chengdu weavers.",
  },
  backToFeed: { zh: "返回发现", en: "Back to Discover" },
  footerNote: {
    zh: "为四川大学 TRAE 黑客松而作 · 屏幕里的故人",
    en: "Built for the Sichuan University TRAE Hackathon · The People on the Screen",
  },
  loading: { zh: "载入中", en: "Loading" },
  retry: { zh: "重试", en: "Retry" },
  errorGeneric: { zh: "回信被时空耽误了，再试一次。", en: "The reply was delayed by a century. Try again." },
  aboutTitle: { zh: "关于这个虚构的社交网络", en: "About this fictional network" },
  memoryYouTold: { zh: "你告诉过 TA", en: "What you told them" },
};

export const t = (key: keyof typeof UI | string, lang: Lang): string => {
  const entry = UI[key];
  if (!entry) return key;
  return entry[lang];
};
