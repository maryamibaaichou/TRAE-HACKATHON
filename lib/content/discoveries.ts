import type { Discovery } from "./content.types";

/**
 * Ten cultural discoveries — the "why this matters" layer.
 * Each is a true story that links two cultures or two centuries, with one
 * sentence (the bridge) a student can carry away, and a classroom prompt.
 */

const t = (zh: string, en: string): Discovery["hook"] => ({ zh, en });

export const DISCOVERIES: Discovery[] = [
  {
    id: "disc-one-question",
    title: t("同一个问题，相反的答案", "One question, opposite answers"),
    hook: t("“因材施教”最早是什么样子？", "What did “teach the individual” look like at the very start?"),
    story: {
      zh: "《论语·先进》记：子路问“听到了就去做吗”，孔子说“有父兄在，别急”；冉有问同样的问题，孔子说“去做”。公西华不解，孔子解释：冉有退缩，所以推他；子路胆大，所以压他。两千五百年后，教育心理学把这件事叫“适应性教学”。孔子去世约十年后，苏格拉底出生，在万里之外同样用提问教学；两人都没有留下自己的书。",
      en: "Analects 11.22: Zilu asks whether to act at once; Confucius says no, he has father and brothers. Ran You asks the same; Confucius says go. Gongxi Hua is puzzled, and Confucius explains: Ran You hangs back, so I pushed; Zilu is bold, so I reined in. Twenty-five centuries later educators call this “adaptive teaching”. About a decade after Confucius died, Socrates was born and taught by questions a world away; neither man wrote a book.",
    },
    bridge: t(
      "“因材施教”与“苏格拉底式提问”诞生于同一百年，说明好的教学法是不同文明各自发现的。",
      "“Teach the individual” and the Socratic question were born within a century of each other — good pedagogy is something civilisations discovered independently.",
    ),
    facts: ["conf-same-question", "conf-transmit", "conf-socrates"],
    personas: ["confucius"],
    teach: {
      question: t("统一标准与因材施教可以同时成立吗？", "Can a common standard and teaching the individual both hold?"),
      task: t("为同一道题给两位同学各写一句不同的提示。", "Write a different hint on the same problem for two classmates."),
    },
  },
  {
    id: "disc-metre",
    title: t("一场战争量出来的单位", "A unit measured through a war"),
    hook: t("你手机地图上的“米”是怎么来的？", "Where does the metre on your phone's map come from?"),
    story: {
      zh: "1791年，法国把米定义为北极到赤道距离的一千万分之一。德拉布里和梅尚从敦刻尔克量到巴塞罗那，量了七年；两人都被当作间谍逮捕，梅尚被困在巴塞罗那。拿破仑的帝国继续推行米制，但1812年他妥协了一次；直到1840年，法国才全面禁用旧单位。1875年《米制公约》把它推向世界；中国1929年立法采用。",
      en: "In 1791 France defined the metre as one ten-millionth of the pole-to-equator arc. Delambre and Méchain surveyed from Dunkirk to Barcelona for seven years; both were arrested as spies and Méchain was detained in Barcelona. Napoleon's empire kept promoting the system, yet compromised in 1812; not until 1840 did France ban the old units outright. The Metre Convention of 1875 took it worldwide, and China adopted it by law in 1929.",
    },
    bridge: t(
      "统一的标准不是“更准”就赢了，它靠测量、法律和学校——再加上几十年的坚持。",
      "A common standard does not win by being more accurate. It takes measurement, law and schools — and decades of persistence.",
    ),
    facts: ["nap-metre", "nap-spy", "nap-mesures", "weave-metre-1875"],
    personas: ["napoleon"],
    teach: {
      question: t("为什么商人和农民最初拒绝米制？", "Why did merchants and farmers refuse the metre at first?"),
      task: t("用身体量出一米，比较五个人的“米”差多少。", "Measure a metre with your body and compare across five people."),
    },
  },
  {
    id: "disc-roof-baghdad",
    title: t("成都的屋顶与巴格达的城", "A roof in Chengdu, a city on the Tigris"),
    hook: t("杜甫在成都漏雨的那一年，世界上别的地方在发生什么？", "While Du Fu's roof leaked in Chengdu, what else was happening in the world?"),
    story: {
      zh: "761年八月，秋风卷走了杜甫屋顶的茅草，他写下“安得广厦千万间”。第二年，李白、唐玄宗、唐肃宗相继去世；同一年7月，阿拔斯王朝的哈里发曼苏尔下令营建巴格达——后来造纸术传到那里，八世纪末的巴格达发展了造纸业。传说这是751年怛罗斯之战的俘虏带去的，学者认为造纸术可能更早就传入了。杜甫去世四十多年后，元稹为他写了高度赞誉的墓志；今天约1458首杜诗传世。",
      en: "In the eighth month of 761 an autumn wind tore the thatch from Du Fu's roof, and he wished “a vast mansion” for every poor scholar. The next year Li Bai, Xuanzong and Suzong died, and in July the Abbasid caliph al-Mansur commissioned Baghdad — where paper production developed around the late eighth century. Legend credits prisoners of Talas (751); scholars think the craft came earlier. Yuan Zhen praised Du Fu in an epitaph more than forty years after his death; some 1,458 of his poems survive.",
    },
    bridge: t(
      "同一年表上，一位诗人的屋顶和一座世界之城；历史从来不是各自发生的。",
      "On the same calendar: a poet's roof and a world city. History never happens separately.",
    ),
    facts: ["dufu-roof", "dufu-762", "dufu-paper", "dufu-afterlife", "dufu-count"],
    personas: ["dufu"],
    teach: {
      question: t("为什么杜甫在世时默默无闻，身后却成为中国最伟大的诗人之一？", "Why was Du Fu obscure in his lifetime and one of China's greatest poets afterwards?"),
      task: t("查一查你出生那一年，世界上三件同时发生的事。", "Look up three events from around the world in the year you were born."),
    },
  },
  {
    id: "disc-four-monies",
    title: t("四种钱：干肉、土地、贝壳与纸", "Four kinds of money: meat, land, shells, paper"),
    hook: t("在硬币和纸币之前，人们用什么付钱？", "What did people pay with before coins and banknotes?"),
    story: {
      zh: "“束脩”按一种传统解读是干肉见面礼；这个词也有别的解释，不能说是确定的学费制度。1803年，拿破仑以1500万美元卖掉路易斯安那，每英亩不到三美分：他急着要现金。伊本·白图泰在马尔代夫看到贝壳当钱用，人们把贝壳埋进沙里，等肉烂掉。到了中国，他又看到纸币：“手掌大小，盖着苏丹的印。”四段时间、四个地方，钱都在回答同一个问题：什么东西大家愿意一起信？",
      en: "One traditional reading of shuxiu is a gift of dried meat; alternative readings mean it cannot establish a fixed tuition system. In 1803 Napoleon sold Louisiana for fifteen million dollars, under three cents an acre: he needed cash. In the Maldives Ibn Battuta watched cowrie shells serve as money, buried in sand until the flesh rotted. In China he saw paper money: “the size of the palm of the hand, and stamped with the sultan's seal.” Four times, four places, one question: what will everyone agree to trust?",
    },
    bridge: t(
      "见面礼、土地交易、贝壳货币与纸币不是同一制度；比较它们，可以追问信任与价值如何建立。",
      "A teaching gift, a land transaction, shell currency and paper money are different institutions; comparing them asks how value and trust are established.",
    ),
    facts: ["conf-tuition", "nap-louisiana", "ibn-cowrie", "ibn-paper"],
    personas: ["confucius", "napoleon", "ibnbattuta"],
    teach: {
      question: t("为什么贝壳能在从西非到云南的地方都当钱用？", "Why could one seashell be money from West Africa to Yunnan?"),
      task: t("设计一种班级货币：它稀缺、耐久、便于计数吗？", "Design a class currency: is it scarce, durable and easy to count?"),
    },
  },
  {
    id: "disc-looms-to-code",
    title: t("从成都的织机到你的手机", "From a Chengdu loom to your phone"),
    hook: t("“程序”这个想法，和织布有什么关系？", "What does weaving have to do with the idea of a program?"),
    story: {
      zh: "成都天回镇的老官山西汉墓里，埋着四部木质织机模型——多综多蹑，几个人一起操作。1725年起，里昂相继出现布雄的打孔纸带、法尔孔的打孔卡片和沃康松的自动织机；1801年雅卡尔取得专利，织机从此能“记住”花样，花楼上提花的孩子被替代；里昂丝工1831年和1834年的起义涉及工资与劳动关系，不能简化成反机器运动。巴贝奇在分析机设计中采用穿孔卡片，洛芙莱斯1843年的注记明确比较它与雅卡尔织机；1890年，霍勒瑞斯用穿孔卡片制表系统处理美国人口普查。从综片到卡片再到代码，人类一直在做同一件事：把花样存下来，让它重复。",
      en: "In a Western Han tomb at Laoguanshan, Tianhui town, Chengdu, lie four wooden model looms — multi-heddle machines worked by several people together. From 1725 Lyon produced Bouchon's perforated paper, Falcon's punched cards and Vaucanson's automated loom; in 1801 Jacquard patented a loom that could “remember” a pattern. The device reduced the need for a draw-boy. Lyon’s 1831 and 1834 uprisings concerned wages and labour relations, rather than simply machinery. Babbage designed punched-card control for the Analytical Engine, which Lovelace explicitly compared with Jacquard weaving in 1843; in 1890 Hollerith used a punched-card tabulating system for the US Census. From heddles to cards to code, people kept doing one thing: storing a pattern so it could repeat.",
    },
    bridge: t(
      "织机与计算机可以比较“选择、记录与重复”，但汉代织机不等于存储程序计算机，也不能据此断言直接传承。",
      "Looms and computers invite comparison through selection, recording and repetition. A Han loom is not a stored-program computer, and this comparison does not establish direct transmission.",
    ),
    facts: ["weave-laoguanshan", "weave-punchline", "weave-canuts", "ada-cards-1836", "weave-hollerith"],
    personas: ["artisan", "ada", "napoleon"],
    teach: {
      question: t("自动化替代了一份什么工作？当时的人怎样回应？", "Which job did automation replace, and how did people respond?"),
      task: t("用方格纸设计一行 8 格纹样，写成 0/1 串，让同桌不看原图“织”出来。", "Encode an 8-cell pattern as a 0/1 string and have a deskmate “weave” it."),
    },
  },
  {
    id: "disc-text-is-woven",
    title: t("“文本”就是“编织物”", "“Text” literally means “thing woven”"),
    hook: t("为什么中文的“经”和英文的 text 都和织布有关？", "Why do both Chinese jing and English “text” come from weaving?"),
    story: {
      zh: "《说文解字》释“经”为“织从丝也”——织机上竖直的线。段玉裁注：“必先有经而后有纬。”于是竖线成了“经典”，横线成了“纬书”。英语 text 来自拉丁语 textus，“编织物”，词根 texere 是“编织”；texture、context、tissue 同源。两种互不相干的语言，在同一个地方找到了描述“结构”与“秩序”的词：织机。",
      en: "Xu Shen's dictionary defines jing (经) as “the vertical threads of a weave”. Duan Yucai: “There must be jing before there can be wei.” The vertical thread became the “classic”; the horizontal, the “apocrypha”. English “text” comes from Latin textus, “thing woven”, from texere, “to weave”; texture, context and tissue share the root. Two unrelated languages went to the same place for words about structure and order: the loom.",
    },
    bridge: t(
      "当人们需要谈论“结构”时，汉语和拉丁语都去织机上找词。",
      "When people needed to talk about structure, both Chinese and Latin went to the loom for words.",
    ),
    facts: ["weave-jing-wei", "weave-text"],
    personas: ["artisan"],
    teach: {
      question: t("还有哪些词来自手工艺？“线索”“脉络”呢？", "Which other words come from craft? What about “clue”, or “thread of an argument”?"),
      task: t("在词典里查三个源自手工艺的词，写出它们原来的样子。", "Look up three words born from a craft and describe their original meaning."),
    },
  },
  {
    id: "disc-originates",
    title: t("1843年的问题：机器能创造吗？", "The 1843 question: can a machine originate anything?"),
    hook: t("“AI 有创造力”这句话，一百八十年前就有人反驳过？", "Was “AI is creative” refuted a hundred and eighty years ago?"),
    story: {
      zh: "1843年，阿达·洛芙莱斯在为巴贝奇分析机所写的注记里，写下两段看似矛盾的话。Note A 说分析机“也许能创作精巧而科学的音乐作品”；Note G 则说它“不配说自己能创造任何东西，它只能做我们知道如何命令它去做的事”。她预见的不只是计算，还有后来关于生成与创造的整场争论。至于那张计算伯努利数的表格究竟出自谁手，今天的史学家仍在讨论：有人归于巴贝奇，有人归于洛芙莱斯。",
      en: "In 1843 Ada Lovelace, annotating Babbage's Analytical Engine, wrote two passages that seem to contradict each other. In Note A the Engine “might compose elaborate and scientific pieces of music”; in Note G it “has no pretensions whatever to originate any thing” and only does what we order. She foresaw not just computation but the whole later argument about generation and creation. As to who wrote the table that computes the Bernoulli number — Babbage or Lovelace — historians still disagree.",
    },
    bridge: t(
      "“能生成”与“能创造”是两件事——这个区分在计算机出现之前一百年就写下了。",
      "“Can generate” and “can originate” are two different claims — and the distinction was written a century before any computer existed.",
    ),
    facts: ["ada-notoriginate", "ada-music", "ada-bernoulli", "ada-debate"],
    personas: ["ada"],
    teach: {
      question: t("今天的大模型让洛芙莱斯的哪一句话更成立？", "Which of Lovelace's two sentences do today's models make more true?"),
      task: t("让 AI 写一首四行诗，逐行写下“它为什么这样写”的猜想，标出你其实说不清的部分。", "Have AI write a four-line poem; note why each line is there; mark what you cannot explain."),
    },
  },
  {
    id: "disc-virtue-law",
    title: t("两种秩序：鲁国的父子，巴黎的法典", "Two kinds of order: a family in Lu, a code in Paris"),
    hook: t("父亲偷了羊，孩子该不该作证？", "If a father steals a sheep, should the son testify?"),
    story: {
      zh: "《论语·子路》记，叶公夸耀乡里有个“正直”的人，父亲偷羊他去作证。孔子回答：“父为子隐，子为父隐，直在其中矣。”两千三百年后，拿破仑的《民法典》用2281条规定：统一民事规则、保护私有财产，但权利并不平等。可同一部法典第213条写着“妻子应服从丈夫”。一个用亲情维系秩序，一个用条文划定权利；而“人人平等”在任何时代都要追问：包括谁？",
      en: "Analects 13.18: the Duke of She praises an “upright” man who testified against his own father for stealing a sheep. Confucius replies: “The father conceals for the son, the son for the father — uprightness lies within.” Twenty-three centuries later Napoleon's Civil Code laid out 2,281 articles: consolidated civil rules and property protections, with unequal rights. Yet Article 213 of that same Code reads: “The wife owes obedience to her husband.” One order rests on family feeling, the other on written rights — and every age must ask who counts as “everyone”.",
    },
    bridge: t(
      "德治与法治不是东西对立，而是每个社会都要回答的问题：秩序从哪里来，它保护谁。",
      "Rule by virtue and rule of law are not an East–West opposition; they are questions every society answers: where does order come from, and whom does it protect?",
    ),
    facts: ["conf-sheep", "nap-code", "nap-code-women"],
    personas: ["confucius", "napoleon"],
    teach: {
      question: t("如果亲人犯了错，“隐瞒”是正直还是包庇？", "If a family member does wrong, is concealment integrity or complicity?"),
      task: t("分两组辩论：一组替叶公，一组替孔子；然后交换立场再辩一次。", "Debate in two teams — the Duke of She against Confucius — then switch sides."),
    },
  },
  {
    id: "disc-afterlife",
    title: t("诗人的声名如何跨越时代", "How a poet’s reputation crossed centuries"),
    hook: t("一个人要多晚才能被世界看见？", "How late can the world be in noticing someone?"),
    story: {
      zh: "杜甫759年离开中原后再没回去，770年去世，生前名声远不如身后。813年，元稹为他写墓志，说“诗人以来，未有如子美者”；韩愈写“李杜文章在，光焰万丈长”。他的诗后来被称为“诗史”——用一千四百多首诗，记下了一个王朝由盛转衰的过程。2020年，BBC播出纪录片《杜甫：中国最伟大的诗人》，伊恩·麦克莱恩用英语朗读他的诗。",
      en: "Du Fu left the Central Plains in 759 and never returned; he died in 770, much less celebrated than he later became. In 813 Yuan Zhen's epitaph declared no poet had matched him, and Han Yu wrote that Li Bai and Du Fu blaze on like a great light. His poems came to be called “poet-history”: some 1,450 poems recording an empire's turn from splendour to collapse. In 2020 the BBC aired “Du Fu: China's Greatest Poet”, with Ian McKellen reading him in English.",
    },
    bridge: t(
      "名声可以迟到四十年，也可以跨越一千二百年和一门语言。",
      "Fame can arrive forty years late — or twelve hundred years late, in another language.",
    ),
    facts: ["dufu-afterlife", "dufu-count", "dufu-bbc", "dufu-gongbu"],
    personas: ["dufu"],
    teach: {
      question: t("为什么杜甫的诗被称为“诗史”？", "Why are Du Fu's poems called “poet-history”?"),
      task: t("读《春望》，用三句话写出它记录了哪一段历史。", "Read “Spring View” and state, in three sentences, which history it records."),
    },
  },
  {
    id: "disc-nice-story",
    title: t("一个好听的故事，算不算证据？", "A good story — but what is the evidence?"),
    hook: t("英语 satin 真的来自泉州吗？", "Does English “satin” really come from Quanzhou?"),
    story: {
      zh: "《游记》的中国部分描述刺桐（Zaytūn，通常认作泉州），其中国行程细节仍有讨论。于是流传着一个故事：英语的 satin（缎子）来自 Zaytūn，因为缎子是从那里运往西方的。《在线词源词典》列出了阿拉伯语地名与拉丁语 seta（丝绸）等竞争解释；不能把其中一说当作定论。同一个教训在别处也有：怛罗斯之战的俘虏把造纸术带到巴格达，是传说；雅卡尔被工人扔进河里，也需要独立证据。历史里最好听的那些句子，往往最需要核对。",
      en: "The Rihla describes Zaytūn, usually identified as Quanzhou; details of the Chinese itinerary remain debated. Hence a story: English “satin” comes from Zaytūn, because satin sailed west from there. The Online Etymology Dictionary records competing Arabic-place-name and Latin-seta explanations; a memorable story does not settle an etymology. The same lesson recurs: that prisoners of Talas carried paper-making to Baghdad is legend; stories of workers throwing Jacquard into a river need independent evidence. The best-sounding sentences in history are the ones most in need of checking.",
    },
    bridge: t(
      "辨认有记录、有争议与尚未证实的说法，本身就是历史学习。",
      "Distinguishing recorded, disputed and unverified claims is itself part of learning history.",
    ),
    facts: ["weave-satin", "dufu-paper", "weave-canuts", "ibn-bulghar"],
    personas: ["ibnbattuta", "napoleon"],
    teach: {
      question: t("怎样判断一个“好听的历史故事”是真是假？", "How do you test whether a “good historical story” is true?"),
      task: t("找一个你相信的历史轶事，找到它最早的书面的出处。", "Take a historical anecdote you believe and trace its earliest written source."),
    },
  },
];
