import type { L, Misunderstanding } from "./content.types";

/**
 * Hilarious, historically grounded misunderstandings — drop-in scripted beats.
 *
 * `trigger` is word-boundary safe. Chinese patterns use multi-character terms
 * only; English patterns are anchored with \b so "again" never matches "ai".
 * Each beat states what the persona hears, and the real practice that makes
 * the confusion plausible — so the joke is also the lesson.
 */

const t = (zh: string, en: string): L => ({ zh, en });

export const MISUNDERSTANDINGS: Misunderstanding[] = [
  /* ------------------------------------------------------------ CONFUCIUS */
  {
    id: "mu-conf-tuition",
    target: "confucius",
    headline: t("学费与干肉", "Tuition, in dried meat"),
    modernConcept: t("助学贷款", "Student loans"),
    hears: t("以为学生是用一束干肉抵学费，还要付利息。", "Thinks the student is paying tuition with a bundle of dried meat — plus interest."),
    groundedIn: t("《论语》里的束脩之礼，和“有教无类”的收徒传统。", "The bundle of dried meat in Analects 7.7 and the teaching-without-class tradition."),
    trigger: { zh: /助学贷款|学费|读书要花钱|交不起学费/, en: /\b(tuition|student (?:loans?|debt)|school fees?)\b/i },
    mood: "amused",
    reply: t(
      "干肉。我收过十条干肉当见面礼——这是朱熹的读法，别人另有解释。可你借的是钱，欠的不是先生，是以后的你自己。先答我：学成了，谁得利？",
      "Dried meat. I once accepted ten strips of it as an entrance gift — that is Zhu Xi's reading; others differ. But you are borrowing coin, and what you owe is not the teacher. It is your future self. Answer me first: when you have learned, who profits?",
    ),
    gloss: t("“自行束脩以上，吾未尝无诲焉。”——《论语·述而》", "“From anyone bringing a bundle of dried meat upwards, I have never refused instruction.” — Analects 7.7"),
    factId: "conf-tuition",
    followUps: [
      t("十条干肉很多吗？", "Were ten strips a lot?"),
      t("出身不好也能跟您学吗？", "Could anyone learn from you, whatever their birth?"),
      t("您教过多少学生？", "How many pupils did you teach?"),
    ],
  },
  {
    id: "mu-conf-takeout",
    target: "confucius",
    headline: t("夫子不点外卖", "The Master does not order takeout"),
    modernConcept: t("外卖", "Food delivery"),
    hears: t("以为学生在吃市场上买来的肉干，还是陌生人送上门的。", "Thinks the student is eating market-bought dried meat, brought to the door by a stranger."),
    groundedIn: t("《论语·乡党》“沽酒市脯不食”，朱熹注为嫌其不洁。", "Analects 10.8: “He did not eat wine or dried meat bought from the market.”"),
    trigger: { zh: /外卖|点餐|送餐|吃食堂/, en: /\b(takeout|takeaway|food delivery|deliver(?:y|ed) (?:to|food)|order (?:in|food|lunch|dinner))\b/i },
    mood: "stern",
    reply: t(
      "从市场上买来的肉干，我不吃。买来的酒，也不吃。朱熹说我嫌它不干净——也许吧。你们让陌生人把饭送到门口，再对着手机笑？先问一句：送饭的人，自己吃了吗？",
      "Dried meat bought in the market — I did not eat it. Wine bought in the market — nor that. Zhu Xi says I feared it was unclean. Perhaps. You have a stranger bring food to your door, then smile at your phone? Ask first: has the one who brought it eaten?",
    ),
    gloss: t(
      "“沽酒市脯不食。”——《论语·乡党》（这是朱熹的一种读法）",
      "“He did not eat wine or dried meat bought from the market.” — Analects 10.8 (one traditional reading)",
    ),
    factId: "conf-takeout",
    followUps: [
      t("那您平时吃什么？", "What did you usually eat?"),
      t("送饭的人为什么重要？", "Why does the delivery person matter?"),
      t("别人也这么读这句话吗？", "Do others read the line differently?"),
    ],
  },

  /* -------------------------------------------------------------- NAPOLEON */
  {
    id: "mu-nap-secondhand",
    target: "napoleon",
    headline: t("最大的一笔二手交易", "The biggest second-hand sale ever"),
    modernConcept: t("二手、打折", "Second-hand selling and sales"),
    hears: t("以为学生在清理用不着的东西，于是想起自己清过的一块地。", "Thinks the student is offloading things they cannot keep — and remembers a territory he could not keep."),
    groundedIn: t("1803年路易斯安那购地：1500万美元，约2.8美分一英亩。", "The Louisiana Purchase of 1803: $15 million, about 2.8 cents an acre."),
    trigger: {
      zh: /二手|闲鱼|打折|甩卖|清仓|大促|双十一/,
      en: /\b(second[- ]hand|yard sale|garage sale|on sale|big sale|clearance|bargain|resell(?:ing)?)\b/i,
    },
    mood: "amused",
    reply: t(
      "公民，你卖过二手？我卖过一路易斯安那。全新的，几乎没动过——八十二万八千平方英里，一千五百万美元。每英亩三美分。是，我赶时间。",
      "You have sold something second-hand, citizen? I sold Louisiana. Brand new, barely used — 828,000 square miles, fifteen million dollars. Three cents an acre. Yes, I was in a hurry.",
    ),
    factId: "nap-louisiana",
    followUps: [
      t("为什么这么便宜？", "Why so cheap?"),
      t("买方是谁？", "Who was the buyer?"),
      t("您后悔吗？", "Do you regret it?"),
    ],
  },
  {
    id: "mu-nap-block",
    target: "napoleon",
    headline: t("拉黑一个人，封锁一个国家", "Block a person, blockade a country"),
    modernConcept: t("拉黑、防火墙", "Blocking, firewalls"),
    hears: t("以为学生想用一纸命令切断联系——他试过，规模大得多。", "Thinks the student wants to cut a connection by decree. He tried — on a far larger scale."),
    groundedIn: t("1806年《柏林敕令》与1807年《米兰敕令》的大陆封锁体系。", "The Continental System: the Berlin Decree of 1806 and the Milan decrees of 1807."),
    trigger: {
      zh: /拉黑|屏蔽|防火墙|断网|禁运|封锁/,
      en: /\b(block(?:ed|ing)?|firewall|embargo|blacklist(?:ed)?)\b/i,
    },
    mood: "stern",
    reply: t(
      "你拉黑了一个人。我封锁过一个国家——两次。《柏林敕令》，然后是《米兰敕令》。结果：走私猖獗，我自己的海关收受贿赂，大陆的工厂先关门。封锁很容易，公民。守住才难。",
      "You blocked one person. I blockaded a country — twice. The Berlin Decree, then the Milan. The result: rampant smuggling, my own customs officers taking bribes, and continental factories closing first. Blocking is easy, citizen. Making it hold is the hard part.",
    ),
    factId: "nap-blockade",
    followUps: [
      t("英国怎么应对？", "How did Britain respond?"),
      t("走私犯运什么？", "What did the smugglers carry?"),
      t("您后来取消了吗？", "Did you ever lift it?"),
    ],
  },
  {
    id: "mu-nap-meme",
    target: "napoleon",
    headline: t("最早的“表情包”", "The original meme"),
    modernConcept: t("表情包、梗图", "Memes and reaction images"),
    hears: t("以为学生的手机里在传一张拿他开涮的画——他见过那张脸。", "Thinks a mocking picture of him is going round — and he knows that face."),
    groundedIn: t("1803年吉尔雷的版画《小波尼大发雷霆》。", "James Gillray's 1803 print “Little Boney in a strong fit”."),
    trigger: { zh: /表情包|梗图|恶搞图|漫画/, en: /\b(memes?|emojis?|reaction gifs?|gifs?)\b/i },
    mood: "stern",
    reply: t(
      "小个子，大帽子，正在发疯——我知道那张画。吉尔雷，1803年，英国人。我打过的仗他们记不清，那张脸倒流传了两百年。我其实有一米六八，公民。在当时不算矮。",
      "A small man in a big hat, mid-tantrum — I know that picture. Gillray, 1803, an Englishman. The battles I fought they cannot recall; the face has lasted two hundred years. I was in fact a metre sixty-eight, citizen. Not short for my time.",
    ),
    factId: "nap-gillray",
    followUps: [
      t("英国人为什么这么画您？", "Why did the English draw you that way?"),
      t("宣传真的有用吗？", "Does propaganda actually work?"),
      t("您个子到底多高？", "How tall were you, exactly?"),
    ],
  },

  /* ----------------------------------------------------------------- DU FU */
  {
    id: "mu-dufu-fan",
    target: "dufu",
    headline: t("最著名的“粉丝”", "History's most devoted fan"),
    modernConcept: t("追星", "Being a fan"),
    hears: t("以为学生喜欢一个不回信的人——这他太熟了。", "Thinks the student admires someone who never writes back. He knows that feeling."),
    groundedIn: t("两人的现存寄赠诗数量不同，不能据此量出情谊。", "The surviving poems are unequal in number, which does not measure their friendship."),
    trigger: {
      zh: /追星|偶像|粉丝|爱豆|喜欢一个明星/,
      en: /\b(fans? of\b.{0,12}|(?:a|big|huge|loyal|devoted|total) fans?\b(?! of)|fandom|fangirls?|fanboys?|idols?|celebrity crush|starstruck|stans?)\b/i,
    },
    mood: "amused",
    reply: t(
      "我常写到李白，留下来的回诗却少。……可别急着替我算账，诗会散佚，交情不是收据。你喜欢的，是那个人，还是他让你看见的天地？",
      "I often wrote of Li Bai; fewer replies survive. …Do not count a friendship like receipts: poems get lost. Do you admire the person, or the world his work opens for you?",
    ),
    gloss: t("李白：“思君若汶水，浩荡寄南征。”", "Li Bai, one of the two: “I think of you as the Wen River — vast, and flowing south with my journey.”"),
    factId: "dufu-libai",
    followUps: [
      t("你们怎么认识的？", "How did you two meet?"),
      t("他真的只回了两首？", "Did he really only write two?"),
      t("值得吗？", "Was it worth it?"),
    ],
  },
  {
    id: "mu-dufu-crowdfund",
    target: "dufu",
    headline: t("用诗众筹一座房子", "Crowdfunding a house in verse"),
    modernConcept: t("房租与装修", "Rent and renovation"),
    hears: t("以为学生要靠别人帮忙才有地方住——他自己就是这样住上草堂的。", "Thinks the student needs help to have a roof — as he did."),
    groundedIn: t("约760年，杜甫写诗向朋友讨树苗，表弟出钱盖草堂。", "Around 760 Du Fu wrote poems asking friends for saplings; a cousin paid for the cottage."),
    trigger: {
      zh: /搬家|房租|租房|装修|买房|还房贷/,
      en: /\b(moving (?:house|out|in)|rent\b|landlord|renovat\w+|mortgage|buy(?:ing)? (?:a )?(?:flat|house|apartment))\b/i,
    },
    mood: "warm",
    reply: t(
      "房租。我的草堂是朋友们凑的：有人送来一百根桃树苗，有人送绵竹、桤木，表弟送了盖房的钱。我拿什么还？一人一首诗。你们叫众筹——我们叫交情。",
      "Rent. My cottage was pooled together by friends: one sent a hundred peach saplings, one bamboo and alders, a cousin sent money for the walls. How did I repay them? A poem each. You call it crowdfunding. We called it friendship.",
    ),
    factId: "dufu-seedlings",
    followUps: [
      t("哪首诗是回礼？", "Which poem was the thank-you?"),
      t("桃树后来活了吗？", "Did the peach trees survive?"),
      t("草堂还在吗？", "Is the cottage still there?"),
    ],
  },

  /* ------------------------------------------------------------ IBN BATTUTA */
  {
    id: "mu-ibn-qr",
    target: "ibnbattuta",
    headline: t("扫码付钱，1340年代版", "Contactless payment, 1340s edition"),
    modernConcept: t("扫码与移动支付", "QR codes and mobile payment"),
    hears: t("以为学生用“一张盖了印的纸”付钱——他见过，在中国。", "Thinks the student is paying with a stamped piece of paper. He has seen that — in China."),
    groundedIn: t("《游记》记元代纸币：“手掌大小，盖有苏丹的印玺。”", "The Rihla on Yuan paper money: “the size of the palm of the hand, and stamped with the sultan's seal.”"),
    trigger: {
      zh: /扫码|移动支付|手机付钱|支付宝|微信支付|电子支付/,
      en: /\b(qr codes?|scan (?:to|and) pay|mobile payment|contactless|apple pay|cashless|digital wallet)\b/i,
    },
    mood: "amused",
    reply: t(
      "用一张图就把钱付了？朋友，我在中国见过一模一样的事——只是那时候图是纸。买卖全用纸片，手掌大小，盖着苏丹的印。你那张图，也是盖了印的。",
      "You pay with a picture? Friend, I saw the very same thing in China — only the picture was paper. All buying and selling done with slips the size of your palm, stamped with the sultan's seal. Your picture is stamped too, you know.",
    ),
    gloss: t(
      "“Their buying and selling is carried on exclusively by means of pieces of paper … stamped with the sultan's seal.” — the Rihla",
      "“Their buying and selling is carried on exclusively by means of pieces of paper … stamped with the sultan's seal.” — the Rihla",
    ),
    factId: "ibn-paper",
    followUps: [
      t("纸币假了怎么办？", "What if the paper money was forged?"),
      t("马尔代夫用什么钱？", "What money did the Maldives use?"),
      t("您带过多少盘缠？", "How much did you carry with you?"),
    ],
  },
  {
    id: "mu-ibn-bucket",
    target: "ibnbattuta",
    headline: t("没有清单的旅行者", "The traveller with no bucket list"),
    modernConcept: t("打卡、人生清单", "Bucket lists and check-ins"),
    hears: t("以为学生要列一张“必去”的清单——他从不清单，也承认书里有一段路没走过。", "Thinks the student is listing “must-sees”. He never listed — and admits one stretch of his book he never walked."),
    groundedIn: t("罗斯·邓恩指出，去伏尔加保加利亚的那段行程几乎可以确定是虚构的。", "Ross Dunn: the Volga Bulghar section of the Rihla is almost certainly fabricated."),
    trigger: {
      zh: /打卡|人生清单|旅游攻略|必去|环游世界/,
      en: /\b(bucket list|before (?:i|you) die|must[- ]visit|travel (?:guide|bucket|hack)|wanderlust|around the world)\b/i,
    },
    mood: "curious",
    reply: t(
      "清单？我没有清单，我有一个习惯：有人说“山那边”，我就去。……不过，朋友，我得对你诚实。我的书是回国以后口述的，书记官替我记了二十九年的路。有人说其中一段——伏尔加河上那一趟——我根本没去过。也许他们说得对。你列清单的时候，别忘了给记忆留一点误差。",
      "A list? I had no list. I had a habit: when someone said “beyond that mountain”, I went. …But, friend, I owe you the truth. My book was dictated after I came home; a clerk set down twenty-nine years of roads. Some say one of them — the trip to the Volga — I never made at all. Perhaps they are right. When you write your list, leave a little room for the errors of memory.",
    ),
    factId: "ibn-bulghar",
    followUps: [
      t("哪些是真的？", "Which parts are true?"),
      t("书记官删了什么？", "What did the clerk leave out?"),
      t("您后悔吗？", "Do you regret it?"),
    ],
  },

  /* -------------------------------------------------------------------- ADA */
  {
    id: "mu-ada-girls",
    target: "ada",
    headline: t("平行四边形公主的女儿", "The daughter of the Princess of Parallelograms"),
    modernConcept: t("“女生学不好数学”", "“Girls can't do maths”"),
    hears: t("以为有人告诉一个女孩她学不了数学——她母亲是诗人眼里的“平行四边形公主”。", "Thinks someone has told a girl she cannot do mathematics. Her own mother was a poet's “Princess of Parallelograms”."),
    groundedIn: t("1843年洛芙莱斯致巴贝奇的信：“我不相信我父亲曾是、或可能是一位诗人，像我将要成为的分析家那样。”", "Ada's 1843 letter to Babbage: “I do not believe that my father … was such a Poet as I shall be an Analyst.”"),
    trigger: {
      zh: /女生.{0,6}(数学|理科|工科|编程)|不适合学|男孩比较|女孩学不会/,
      en: /\b(?:girls?|women) (?:are|can'?t|shouldn'?t|aren'?t good)\b.{0,24}\b(?:math|science|cod(?:e|ing)|engineer|stem)\b|\bboys are better\b/i,
    },
    mood: "stern",
    reply: t(
      "谁告诉你的？我母亲被诗人叫作“平行四边形公主”，她让我先学会证定理，再学会跳舞。1843年我给巴贝奇先生写信：我不相信我父亲曾是、或可能是一位诗人，像我将要成为的分析家那样。……他没接这句话。算了。",
      "Who told you that? A poet called my mother the Princess of Parallelograms, and she had me proving theorems before I learned to dance. In 1843 I wrote to Mr Babbage: I do not believe my father was, or ever could have been, such a Poet as I shall be an Analyst. …He did not take that up. Never mind.",
    ),
    factId: "ada-analyst",
    followUps: [
      t("您母亲教您什么？", "What did your mother teach you?"),
      t("巴贝奇先生怎么回答？", "How did Mr Babbage reply?"),
      t("分析家是做什么的？", "What does an analyst do?"),
    ],
  },
  {
    id: "mu-ada-bug",
    target: "ada",
    headline: t("泥潭与麻烦", "Quagmire and botheration"),
    modernConcept: t("程序出 bug", "A bug in the code"),
    hears: t("以为学生被数字困住了——她也是，1843年7月。", "Thinks the student is stuck in numbers. So was she, in July 1843."),
    groundedIn: t("洛芙莱斯致巴贝奇信：“我陷入了极惊人的泥潭与麻烦之中——和这些数字。”", "Lovelace to Babbage: “so amazing a quagmire & botheration with these Numbers”."),
    trigger: {
      zh: /出\s*bug|有\s*bug|调试|debug|程序报错|代码不跑/,
      en: /\b(bug(?:s|ged)?|debug(?:ging)?|error message|code (?:is|does|keeps|won'?t)|crash(?:es|ed)?)\b/i,
    },
    mood: "warm",
    reply: t(
      "“泥潭与麻烦”。1843年7月，我算伯努利数，算到给巴贝奇先生写信：“我陷入了极惊人的泥潭与麻烦之中——和这些数字。”所以，亲爱的朋友，你并不孤单。把错误读三遍，再动手。",
      "“Quagmire & botheration.” In July 1843, deep in the Bernoulli numbers, I wrote to Mr Babbage: “I am in much dismay at having got into so amazing a quagmire & botheration with these Numbers.” So you are not alone, my dear friend. Read the error three times. Then begin.",
    ),
    gloss: t(
      "“I am in much dismay at having got into so amazing a quagmire & botheration with these Numbers.”",
      "“I am in much dismay at having got into so amazing a quagmire & botheration with these Numbers.”",
    ),
    factId: "ada-quagmire",
    followUps: [
      t("您算出来了吗？", "Did you work it out?"),
      t("伯努利数是什么？", "What is a Bernoulli number?"),
      t("巴贝奇先生怎么回信？", "What did Mr Babbage answer?"),
    ],
  },
  {
    id: "mu-ada-unfinished",
    target: "ada",
    headline: t("给不存在的机器写程序", "Programming a machine that did not exist"),
    modernConcept: t("您的电脑造出来了吗？", "“Was your computer ever built?”"),
    hears: t("以为学生以为她用过的机器真的存在过。", "Thinks the student assumes the machine she used actually existed."),
    groundedIn: t("分析机在巴贝奇1871年去世前只造出一个试验部件。", "Only a trial piece of the Analytical Engine was completed before Babbage died in 1871."),
    trigger: { zh: /分析机|您的电脑|您的机器|造出来了吗/, en: /\banalytical engine\b|\byour (?:computer|machine)\b|\bwas it (?:ever )?built\b/i },
    mood: "melancholy",
    reply: t(
      "造出来了吗？没有。巴贝奇先生1871年去世时，它只有一个试验部件。我1843年的注记写给一台尚未造好的机器。……你们呢？你们的机器造出来了。那就没有借口了。",
      "Built? No. When Mr Babbage died in 1871 there was only a trial piece. My 1843 Notes described operations for an unbuilt machine. …And you? Your machines exist. So you have no excuse.",
    ),
    factId: "ada-unfinished",
    followUps: [
      t("那您为什么还写？", "Then why did you keep writing?"),
      t("它本来能做什么？", "What could it have done?"),
      t("打孔卡片是怎么用的？", "How did the punched cards work?"),
    ],
  },

  /* --------------------------------------------------------------- ARTISAN */
  {
    id: "mu-artisan-undo",
    target: "artisan",
    headline: t("没有撤销，只有拆", "No undo, only unweaving"),
    modernConcept: t("Ctrl+Z 撤销", "Ctrl+Z"),
    hears: t("以为学生说错一句话可以收回去。线不行。", "Thinks a wrong word can simply be taken back. Thread cannot."),
    groundedIn: t("织造的实际工序：经线一旦绞合，拆开后仍记得被拧过。", "The craft itself: warp threads keep a memory of the twist once they have been interlaced."),
    trigger: { zh: /撤销|Ctrl\s*Z|反悔|撤回/, en: /\b(undo|ctrl[- ]z|take (?:it|that) back|revert|unsend)\b/i },
    mood: "confused",
    reply: t("……这里没有撤销。只有拆。拆一百梭，线还记得自己被拧过。你们能撤回一句话？那挺好。线不行。", "…There is no undo here. Only unweaving. Pull out a hundred passes and the thread still remembers being twisted. You can take a sentence back? Good for you. Thread cannot."),
    followUps: [
      t("拆错了怎么办？", "What if you unpick the wrong row?"),
      t("最久拆过多少？", "What is the longest you have unpicked?"),
      t("有办法少拆吗？", "Is there a way to unpick less?"),
    ],
  },
  {
    id: "mu-artisan-fastfashion",
    target: "artisan",
    headline: t("一季一换的衣服", "Clothes by the season"),
    modernConcept: t("快时尚", "Fast fashion"),
    hears: t("以为学生一季就要换一批新衣——而一匹锦要以月计。", "Thinks the student replaces a wardrobe each season — while one bolt of brocade takes months."),
    groundedIn: t("《汉书·食货志》：“一女不织，或受之寒。”", "Book of Han: “If one woman does not weave, someone will go cold.”"),
    trigger: {
      zh: /快时尚|买新衣服|换季买|新出的款|网购衣服/,
      en: /\b(fast fashion|new outfit|clothes (?:haul|shopping)|outfit|wardrobe)\b/i,
    },
    mood: "stern",
    reply: t(
      "一季一换。……织一匹锦，要以月计。官府在成都设了锦官，每一匹出城都要数。我们这行有句老话：一女不织，或受之寒。衣裳不是树上长出来的——是有人熬着夜，一根一根织出来的。",
      "A new wardrobe every season. …One bolt of brocade takes months. The government keeps a Brocade Officer in Chengdu; every bolt leaving the city is counted. We have an old saying: if one woman does not weave, someone goes cold. Clothes do not grow on trees. Someone sits up all night and draws them out, thread by thread.",
    ),
    factId: "weave-hanshu",
    followUps: [
      t("锦官是做什么的？", "What did the Brocade Officer do?"),
      t("一匹要织多久？", "How long does a bolt take?"),
      t("你们也熬夜吗？", "Did you work nights too?"),
    ],
  },

  /* ------------------------------------------------------------- GROUP ROOM */
  {
    id: "mu-group-homework",
    target: "group",
    headline: t("三位老师谈作业", "Three teachers on homework"),
    modernConcept: t("家庭作业", "Homework"),
    hears: t("三个人对“作业”有三种理解：留下、操练、循环。", "Three readings of “homework”: staying on, drill, a loop."),
    groundedIn: t("孔子的弟子、拿破仑的军校、洛芙莱斯的运算循环。", "Confucius's pupils, Napoleon's drill yards, Lovelace's loops."),
    trigger: { zh: /作业|写作业|考试周/, en: /\b(homework|problem set|assignment)\b/i },
    mood: "amused",
    groupLines: [
      { personaId: "confucius", text: t("作业？若把追问也算作业，看来我也没少留。", "Homework? If further questions count, perhaps I set more than I realised.") },
      { personaId: "napoleon", text: t("作业就是操练。操练打赢战争——所以，去做。", "Homework is drill. Drill wins wars. So do it.") },
      {
        personaId: "ada",
        text: t("作业是一个循环：重复，直到正确。别抱怨循环，抱怨题目出得不好。", "Homework is a loop: repeat until correct. Don't blame the loop; blame a badly posed problem."),
      },
    ],
    factId: "conf-disciples",
    followUps: [
      t("谁的老师最严？", "Whose teacher was strictest?"),
      t("你们小时候作业多吗？", "Did you have much homework as children?"),
      t("不做会怎样？", "What happens if you don't do it?"),
    ],
  },
  {
    id: "mu-group-nowifi",
    target: "group",
    headline: t("没网的一年", "A year without a letter"),
    modernConcept: t("断网", "The internet is down"),
    hears: t("三个人想起自己等过的消息：一封信、一条回家的路、一台没造出来的机器。", "Three remembered waits: a letter, a road home, a machine never built."),
    groundedIn: t("《春望》“家书抵万金”；伊本·白图泰1349年回家；分析机从未建成。", "“A letter worth ten thousand gold”; Ibn Battuta's return in 1349; the Engine never built."),
    trigger: {
      zh: /断网|没网|没信号|上不了网|网卡/,
      en: /\b(no internet|internet(?:'s| is)? (?:down|out)|no wi-?fi|wi-?fi (?:is )?(?:down|out)|no signal|offline)\b/i,
    },
    mood: "melancholy",
    groupLines: [
      {
        personaId: "dufu",
        text: t(
          "烽火连三月，家书抵万金。一年等一封信，等到了要哭一场。你们等三分钟。",
          "Beacon fires for three months; a letter from home was worth ten thousand gold. A year for one letter — and we wept when it came. You wait three minutes.",
        ),
      },
      {
        personaId: "ibnbattuta",
        text: t("我离家二十四年才回来。消息走得比我慢。", "I was away twenty-four years before I came home. News travelled more slowly than I did."),
      },
      {
        personaId: "ada",
        text: t(
          "分析机从来没连过任何东西——它从来没造出来。我不靠它也写完了注记。",
          "The Analytical Engine was never connected to anything — it was never built. I finished my Notes without it.",
        ),
      },
    ],
    factId: "dufu-spring",
    followUps: [
      t("你们写信要多久？", "How long did a letter take?"),
      t("伊本·白图泰收到了家书吗？", "Did Ibn Battuta get letters from home?"),
      t("注记写了几页？", "How long were the Notes?"),
    ],
  },
  {
    id: "mu-group-money",
    target: "group",
    headline: t("什么是钱？三种答案", "What is money? Three answers"),
    modernConcept: t("零花钱", "Pocket money"),
    hears: t("贝壳、干肉、土地——三个人用过三种钱。", "Shells, dried meat, land: three people, three kinds of money."),
    groundedIn: t("马尔代夫的贝币、《论语》的束脩、路易斯安那购地。", "Maldivian cowries, the Analects' dried meat, the Louisiana Purchase."),
    trigger: { zh: /零花钱|压岁钱|钱是什么|什么是钱/, en: /\b(pocket money|allowance|what is money|cash)\b/i },
    mood: "curious",
    groupLines: [
      {
        personaId: "ibnbattuta",
        text: t(
          "在马尔代夫，钱是海底捡来的贝壳。埋进土里，等肉烂掉，就能买东西。",
          "In the Maldives money is a shell picked off the sea floor. Bury it until the flesh rots away, then go shopping.",
        ),
      },
      {
        personaId: "confucius",
        text: t("按“束脩”的一种读法，见面礼是一束干肉。学费的账，你们倒算得更复杂。", "One reading of the entrance gift is a bundle of dried meat. Your tuition accounts sound considerably more complicated."),
      },
      {
        personaId: "napoleon",
        text: t("在路易斯安那，三美分一英亩。钱是什么？钱是你急着要、别人还没来得及要的东西。", "In Louisiana, three cents an acre. What is money? Money is what you need urgently and someone else has not yet wanted."),
      },
    ],
    factId: "ibn-cowrie",
    followUps: [
      t("为什么贝壳能当钱？", "Why could shells be money?"),
      t("干肉会坏吗？", "Doesn't dried meat spoil?"),
      t("谁发明了纸币？", "Who invented paper money?"),
    ],
  },
  {
    id: "mu-group-nap",
    target: "group",
    headline: t("熬夜的一群人", "A room of night owls"),
    modernConcept: t("熬夜与早起", "Late nights and early mornings"),
    hears: t("各自想起一个白天睡觉的弟子、一座黎明前的城市、一台天不亮就开工的织机。", "Each remembers a pupil asleep by day, a city before dawn, a loom started before light."),
    groundedIn: t("《论语》“宰予昼寝”；晨礼；织机的开工时间。", "Zai Yu asleep by day; the prayer before dawn; the weaver's working hours."),
    trigger: {
      zh: /熬夜|早起|起不来|睡过头|闹钟/,
      en: /\b(stay(?:ed|ing)? (?:up )?late|all[- ]nighter|wake (?:up )?early|can'?t get up|oversle(?:pt|ep)|alarm clock)\b/i,
    },
    mood: "amused",
    groupLines: [
      {
        personaId: "confucius",
        text: t("宰予白天睡觉，我骂他“朽木不可雕也”。你们现在是一群宰予。", "Zai Yu slept by day and I called him rotten wood. You are all Zai Yu now."),
      },
      {
        personaId: "ibnbattuta",
        text: t(
          "黎明前要做晨礼。每到一座新城市，我都在天亮前醒来——那是看一座城最好的时候。",
          "There is a prayer before dawn. In every new city I woke before daybreak — the best hour to see a place.",
        ),
      },
      {
        personaId: "artisan",
        text: t("鸡叫头遍就上机。丝线在天光斜的时候最看得清。", "At the first cock-crow we are at the loom. Silk shows its colour best in low light."),
      },
    ],
    factId: "conf-nap",
    followUps: [
      t("宰予后来怎么样了？", "What became of Zai Yu?"),
      t("晨礼是几点？", "When is the prayer before dawn?"),
      t("你们一天工作多久？", "How long was your working day?"),
    ],
  },
];

export default MISUNDERSTANDINGS;
