import type { Basis, Reference, SourcedFact } from "./content.types";

/**
 * The single source of truth for every historical claim in this content pack.
 * Every scenario, beat, post and discovery points here by id.
 *
 * References supplied by the pack author; integration review qualifies disputed claims.
 * Text evidence reports what a source says, not independent confirmation of events.
 * `basis` tells the reader how much to trust it:
 *   primary    — the text or object itself
 *   scholarly  — standard modern scholarship / a reference work
 *   traditional — a traditional reading that scholars debate
 */

const WS = "https://zh.wikisource.org/wiki/";

function f(
  id: string,
  title: [string, string],
  body: [string, string],
  note: [string, string],
  year: string | undefined,
  source: Reference,
  basis: Basis,
): SourcedFact {
  return {
    id,
    title: { zh: title[0], en: title[1] },
    body: { zh: body[0], en: body[1] },
    sourceNote: { zh: note[0], en: note[1] },
    year,
    source,
    basis,
  };
}

const CONFUCIUS: SourcedFact[] = [
  f(
    "conf-same-question",
    ["同一个问题，两个答案", "One question, two answers"],
    [
      "子路问“听到了就去做吗”，孔子答“有父兄在”；冉有问同样的问题，孔子答“去做”。冉有退缩，所以推他一把；子路胆子有两个人大，所以拉他一把。",
      "Zilu asked whether to act at once on what one hears; Confucius said no — he has father and elder brothers. Ran You asked the same; Confucius said yes. Ran You holds back, so push him; Zilu is bold as two men, so rein him in.",
    ],
    ["《论语·先进》原文", "Analects, Book 11, original text"],
    "前5世纪 / 5th c. BCE",
    { work: "论语·先进", author: "杨伯峻《论语译注》", locator: "11.22（朱熹本作 11.21）", url: `${WS}論語/先進第十一` },
    "primary",
  ),
  f(
    "conf-tuition",
    ["束脩：一束干肉的见面礼", "A bundle of dried meat as the entrance gift"],
    [
      "“自行束脩以上，吾未尝无诲焉。”朱熹把“束脩”读作十条干肉，是最薄的拜师礼。也有人把它解作“自我约束”或“十五岁以上”，至今没有定论。",
      "“From anyone bringing a bundle of dried meat upwards, I have never refused instruction.” Zhu Xi read the bundle as ten strips of dried meat — the thinnest possible gift. Others read it as self-discipline, or as the age of fifteen. Still debated.",
    ],
    ["《论语·述而》原文；“十条干肉”是朱熹的读法", "Analects, Book 7; the ten strips are Zhu Xi's reading"],
    "前5世纪 / 5th c. BCE",
    { work: "论语·述而", author: "杨伯峻《论语译注》", locator: "7.7", url: `${WS}論語/述而第七` },
    "traditional",
  ),
  f(
    "conf-no-class",
    ["有教无类", "Teaching without distinction of class"],
    [
      "“有教无类”四个字，被后世读作教育不分出身。在大多数人还以出身定前途的时代，这是一个很前卫的问题：谁来学？",
      "“In teaching, there should be no distinction of classes.” Four characters that asked, early, a radical question: who is allowed to learn?",
    ],
    ["《论语·卫灵公》原文", "Analects, Book 15, original text"],
    "前5世纪 / 5th c. BCE",
    { work: "论语·卫灵公", author: "杨伯峻《论语译注》", locator: "15.39（朱熹本作 15.38）", url: `${WS}論語/衛靈公第十五` },
    "primary",
  ),
  f(
    "conf-sheep",
    ["父亲偷了羊", "The father who stole a sheep"],
    [
      "叶公说，我们乡有个正直的人，父亲偷羊他去作证。孔子说：我们乡的正直不是这样——父为子隐，子为父隐，正直就在其中。",
      "The Duke of She boasted of a man who testified against his own father for stealing a sheep. Confucius replied that in his village uprightness is different: the father shields the son, the son shields the father.",
    ],
    ["《论语·子路》原文", "Analects, Book 13, original text"],
    "前5世纪 / 5th c. BCE",
    { work: "论语·子路", author: "杨伯峻《论语译注》", locator: "13.18", url: `${WS}論語/子路第十三` },
    "primary",
  ),
  f(
    "conf-disciples",
    ["三千弟子，七十二贤", "Three thousand pupils, seventy-two"],
    [
      "《史记》记“弟子盖三千焉，身通六艺者七十有二人”；同书《仲尼弟子列传》又说“受业身通者七十有七人”。两个数字差了五个。",
      "The Records of the Grand Historian say Confucius had about three thousand pupils, seventy-two of them accomplished; the disciples' biography in the same work says seventy-seven. The two numbers differ by five.",
    ],
    ["《史记·孔子世家》", "Records of the Grand Historian, “Confucius” chapter"],
    "约前91年成书 / c. 91 BCE",
    { work: "史记", author: "司马迁", locator: "卷47 孔子世家；卷67 仲尼弟子列传", url: `${WS}史記/卷047` },
    "primary",
  ),
  f(
    "conf-height",
    ["“长九尺有六寸”", "“Nine chi and six cun tall”"],
    ["《史记·孔子世家》形容孔子“长九尺有六寸”。这是数百年后的传记记述；古尺长度及记载可信度均有争议，不能据此确定他的实际身高。", "The later biography in the Shiji describes Confucius as nine chi and six cun tall. The unit conversion and the reliability of this account are uncertain; it does not establish his measured height."],
    ["《史记·孔子世家》；换算为后人推测", "Records of the Grand Historian; the conversion is a modern estimate"],
    "约前91年成书 / c. 91 BCE",
    { work: "史记", author: "司马迁", locator: "卷47 孔子世家", url: `${WS}史記/卷047` },
    "traditional",
  ),
  f(
    "conf-dog",
    ["“然哉！然哉！”", "“So it is! So it is!”"],
    [
      "在郑国，有人对子贡说孔子“累累若丧家之狗”。孔子听了笑道：长相是小事，说我像丧家之狗——然哉！然哉！",
      "In Zheng, a man told Zigong the Master looked like a homeless dog. Confucius laughed: looks hardly matter — but as for the dog, “So it is! So it is!”",
    ],
    ["《史记·孔子世家》原文", "Records of the Grand Historian, original text"],
    "约前91年成书 / c. 91 BCE",
    { work: "史记", author: "司马迁", locator: "卷47 孔子世家", url: `${WS}史記/卷047` },
    "primary",
  ),
  f(
    "conf-takeout",
    ["“沽酒市脯不食”", "“He did not eat market-bought dried meat”"],
    [
      "《论语·乡党》记孔子的饮食，其中一句是“沽酒市脯不食”。朱熹注：买来的酒和肉干恐怕不干净。清代学者另有解释，所以这是“一种读法”。",
      "The Analects list the Master's table manners, including “he did not eat wine or dried meat bought from the market”. Zhu Xi glossed it as a worry about cleanliness. Qing scholars read it differently — one reading, not a settled fact.",
    ],
    ["《论语·乡党》原文；释义有争议", "Analects, Book 10; the interpretation is debated"],
    "前5世纪 / 5th c. BCE",
    { work: "论语·乡党；论语集注", author: "朱熹", locator: "10.8", url: `${WS}論語/鄉黨第十` },
    "traditional",
  ),
  f(
    "conf-nap",
    ["朽木不可雕也", "Rotten wood cannot be carved"],
    [
      "学生宰予白天睡觉。孔子说：朽木不可雕也，粪土之墙不可杇也。这是《论语》里最出名的一次发脾气。",
      "His pupil Zai Yu slept through the day. “Rotten wood cannot be carved; a wall of dung cannot be plastered.” The most famous loss of temper in the Analects.",
    ],
    ["《论语·公冶长》原文", "Analects, Book 5, original text"],
    "前5世纪 / 5th c. BCE",
    { work: "论语·公冶长", author: "杨伯峻《论语译注》", locator: "5.10", url: `${WS}論語/公冶長第五` },
    "primary",
  ),
  f(
    "conf-transmit",
    ["述而不作", "He transmitted and did not invent"],
    ["《论语》7.1记“述而不作，信而好古”。《论语》是后世编成的言行集，形成过程仍有讨论；不能把它当作孔子亲笔写成的书。", "Analects 7.1 presents Confucius as transmitting rather than creating. The Analects is a later compilation of sayings and conversations, with a debated formation history, rather than a book written by Confucius."],
    ["《论语·述而》原文", "Analects, Book 7, original text"],
    "前5世纪 / 5th c. BCE",
    { work: "论语·述而", author: "杨伯峻《论语译注》", locator: "7.1", url: `${WS}論語/述而第七` },
    "traditional",
  ),
  f(
    "conf-socrates",
    ["两位相隔万里的提问者", "Two questioners, worlds apart"],
    ["按通行生卒年，孔子卒于前479年，苏格拉底生于约前470或469年。后世文本都呈现了他们用提问教学的方式；这是教学比较，并不证明两人有直接联系。", "Using conventional dates, Confucius died in 479 BCE and Socrates was born around 470 or 469 BCE. Later texts portray both teaching through questions. This is a comparison, not evidence of direct contact."],
    ["生卒年据斯坦福哲学百科等", "Dates per the Stanford Encyclopedia of Philosophy"],
    "前479—前399 / 479–399 BCE",
    { work: "Stanford Encyclopedia of Philosophy: “Socrates”", locator: "§1 (469–399 BCE)", url: "https://plato.stanford.edu/archives/fall2024/entries/socrates/" },
    "scholarly",
  ),
];

const DU_FU: SourcedFact[] = [
  f(
    "dufu-roof",
    ["茅屋为秋风所破歌", "Song of the Thatched Roof Broken by Autumn Wind"],
    [
      "761年八月，成都浣花溪，秋风卷走杜甫屋顶的三层茅草，南村的孩子抱着茅草跑进竹林。他“归来倚杖自叹息”，却以“安得广厦千万间，大庇天下寒士俱欢颜”作结。",
      "In the eighth month of 761, by the Huanhua Stream in Chengdu, an autumn wind tore three layers of thatch from Du Fu's roof and village children ran off with it. He came back leaning on his staff, sighing — and ended by wishing a vast mansion for every poor scholar in the world.",
    ],
    ["杜甫《茅屋为秋风所破歌》原文", "Du Fu, poem, original text"],
    "761",
    { work: "茅屋为秋风所破歌", author: "杜甫", locator: "《全唐诗》", url: `${WS}茅屋為秋風所破歌` },
    "primary",
  ),
  f(
    "dufu-libai",
    ["诗留下了多少，友情有多深？", "Can surviving poems measure friendship?"],
    ["现存诗集中，杜甫写给或提及李白的诗，常被统计为十余首，李白直接寄给杜甫的诗较少。数量受选目、归属及散佚影响，不能据此衡量两人的情谊。", "Surviving collections contain more poems from Du Fu to or about Li Bai than direct poems from Li Bai to Du Fu. Counts depend on selection, attribution and survival; they do not measure the depth of a friendship."],
    ["后世对杜集、李集的通行统计", "Conventional count from the collected poems"],
    "约744—761",
    { work: "高适为什么不救李白", author: "中国作家网", locator: "2023-08-17", url: "http://www.chinawriter.com.cn/n1/2023/0817/c442005-40058086.html" },
    "scholarly",
  ),
  f(
    "dufu-libai-lines",
    ["“思君若汶水”", "“I think of you like the Wen River”"],
    [
      "李白《沙丘城下寄杜甫》：“思君若汶水，浩荡寄南征。”杜甫则写李白“笔落惊风雨，诗成泣鬼神”“白也诗无敌”。",
      "Li Bai to Du Fu: “I think of you as the Wen River — vast, and flowing south with my journey.” Du Fu on Li Bai: “His brush startles wind and rain; his poem makes ghosts weep.” “White's poems have no rival.”",
    ],
    ["李白、杜甫诗作原文", "Original lines by Li Bai and Du Fu"],
    "约745—759",
    { work: "沙丘城下寄杜甫；寄李十二白二十韵；春日忆李白", author: "李白；杜甫", locator: "《全唐诗》", url: `${WS}沙丘城下寄杜甫` },
    "primary",
  ),
  f(
    "dufu-seedlings",
    ["写诗讨树苗的草堂", "A cottage crowdfunded in poems"],
    ["杜甫诗中向友人请求桃树、竹子等草堂所需物品。《萧八明府实处觅桃栽》有“奉乞桃栽一百根”。这是请求的文本证据，不能据此确认所有树苗已经送达。", "Du Fu wrote poems requesting peach saplings, bamboo and other materials for his cottage. One asks for a hundred peach trees. These poems document requests, rather than proving that every requested gift was delivered."],
    ["杜甫诗题与原句", "Titles and lines of Du Fu's poems"],
    "约760",
    { work: "杜诗详注", author: "仇兆鳌", locator: "萧八明府实处觅桃栽等五首（《全唐诗》卷226）", url: "https://gj.zdic.net/jibu/1144/33096.html" },
    "primary",
  ),
  f(
    "dufu-spring",
    ["家书抵万金", "A letter worth ten thousand gold"],
    [
      "757年春，杜甫被困在叛军占据的长安，写下“国破山河在，城春草木深”与“烽火连三月，家书抵万金”。",
      "In the spring of 757, held in rebel-occupied Chang'an, Du Fu wrote “The state is broken; mountains and rivers remain” and “Beacon fires for three months — a letter from home is worth ten thousand gold”.",
    ],
    ["杜甫《春望》原文", "Du Fu, “Spring View”, original text"],
    "757",
    { work: "春望", author: "杜甫", locator: "《全唐诗》卷224", url: `${WS}春望` },
    "primary",
  ),
  f(
    "dufu-dream",
    ["故人入我梦", "An old friend enters my dream"],
    [
      "《梦李白二首》：“死别已吞声，生别常恻恻。江南瘴疠地，逐客无消息。故人入我梦，明我长相忆。”李白被流放后音讯全无，杜甫梦见了他。",
      "“Parting in death is silenced grief; parting in life is a constant ache. No news of the exile in the miasmic south. My old friend enters my dream — he knows I remember him.”",
    ],
    ["杜甫《梦李白二首》其一原文", "Du Fu, “Dreaming of Li Bai”, original text"],
    "约759",
    { work: "梦李白二首", author: "杜甫", locator: "其一", url: "https://www.lieder.net/lieder/get_text.html?TextId=122965" },
    "primary",
  ),
  f(
    "dufu-762",
    ["762年：巴格达建城", "762: the year Baghdad was founded"],
    [
      "762年，李白、唐玄宗、唐肃宗相继去世；同一年7月30日，阿拔斯王朝哈里发曼苏尔下令营建巴格达。东西两个世界，在同一本年表上。",
      "In 762 Li Bai, Emperor Xuanzong and Emperor Suzong all died — and on 30 July the Abbasid caliph al-Mansur commissioned the building of Baghdad. Two worlds on the same page of the calendar.",
    ],
    ["据通行的历史年表", "Standard historical chronologies"],
    "762",
    { work: "Round city of Baghdad; Emperor Xuanzong", author: "通行年表（引塔巴里等）", locator: "762年条", url: "https://www.worldhistory.org/Emperor_Xuanzong_of_Tang/" },
    "scholarly",
  ),
  f(
    "dufu-afterlife",
    ["身后成名的诗人", "Famous after death"],
    [
      "杜甫生前并不显赫。他去世四十多年后，元稹在813年为他写墓志，说“诗人以来，未有如子美者”；韩愈则写“李杜文章在，光焰万丈长”。",
      "Du Fu was not celebrated in his lifetime. Forty years after his death Yuan Zhen's epitaph (813) declared no poet had ever matched him, and Han Yu wrote that Li Bai and Du Fu blaze on like a great light.",
    ],
    ["元稹墓志；韩愈《调张籍》", "Yuan Zhen's epitaph for Du Fu; Han Yu's poem"],
    "813",
    { work: "调张籍；元氏长庆集", author: "韩愈；元稹", locator: "元稹《唐故工部员外郎杜君墓系铭并序》", url: `${WS}調張籍` },
    "primary",
  ),
  f(
    "dufu-count",
    ["现存一千四百五十八首", "1,458 poems survive"],
    [
      "清代浦起龙《读杜心解》统计杜诗共1458首；今人常说“约一千四百五十余首”。",
      "Pu Qilong's Qing-dynasty edition counted 1,458 poems; today the figure is usually given as about 1,450.",
    ],
    ["浦起龙《读杜心解》统计", "Pu Qilong's Qing-dynasty count"],
    undefined,
    { work: "读杜心解", author: "浦起龙", locator: "统计转引自杜诗选前言", url: "https://www.sxlib.org.cn/dfzy/sczl/whkjp/lwjl/201808/t20180808_953781.html" },
    "scholarly",
  ),
  f(
    "dufu-bbc",
    ["BBC《杜甫：中国最伟大的诗人》", "BBC: “Du Fu: China's Greatest Poet”"],
    [
      "2020年4月，BBC Four播出迈克尔·伍德撰稿并主持的纪录片，伊恩·麦克莱恩爵士用英语朗读杜甫诗作。",
      "In April 2020 BBC Four broadcast a documentary written and presented by Michael Wood, with Sir Ian McKellen reading Du Fu in English.",
    ],
    ["制作公司节目页", "Producer's programme page"],
    "2020",
    { work: "Du Fu: China's Greatest Poet", author: "Michael Wood (dir.)", locator: "BBC Four, 2020年4月", url: "https://www.mayavisionint.com/project/du-fu-chinas-greatest-poet/" },
    "scholarly",
  ),
  f(
    "dufu-gongbu",
    ["“杜工部”的由来", "Why he is called “Du Gongbu”"],
    [
      "764年，成都的剑南节度使严武推荐杜甫做节度参谋、检校工部员外郎。后人因此称他“杜工部”——那是个虚衔。",
      "In 764 Yan Wu, military governor at Chengdu, recommended Du Fu as adviser and nominal vice-director of the Ministry of Works. Hence “Du Gongbu” — an honorary title.",
    ],
    ["《旧唐书·杜甫传》", "Old Book of Tang, biography of Du Fu"],
    "764",
    { work: "旧唐书", author: "刘昫等", locator: "杜甫传", url: "http://www.chinawriter.com.cn/n1/2020/1106/c403994-31920971.html" },
    "primary",
  ),
  f(
    "dufu-paper",
    ["怛罗斯与造纸：一个传说", "Talas and paper: a legend"],
    ["怛罗斯之战俘虏传播造纸术的故事广为流传，但技术传播经过中亚的长期过程，不能归因于一次战役。巴格达约在八世纪末发展造纸业；具体首建年份和传播路径仍须谨慎。", "The familiar Talas prisoners story compresses a longer movement of papermaking through Central Asia into one battle. Baghdad developed paper production around the late eighth century; precise first-mill dates and routes should be treated cautiously."],
    ["技术传播史；怛罗斯故事为传统叙事", "History of technology; the Talas story is a traditional account"],
    "751—约796",
    { work: "The Silk Road: Paper", author: "Smithsonian Folklife Festival", locator: "2002", url: "https://festival.si.edu/2002/the-silk-road/paper/smithsonian" },
    "traditional",
  ),
];

const IBN_BATTUTA: SourcedFact[] = [
  f(
    "ibn-departure",
    ["1325年6月14日出发", "Departure, 14 June 1325"],
    [
      "伊本·白图泰自述，他于1325年6月14日离开丹吉尔去麦加朝圣，“时年二十二岁”。1349年11月他回到丹吉尔。通行的估计是：行程约十二万公里。",
      "Ibn Battuta writes that he left Tangier for Mecca on 14 June 1325, “being at that time twenty-two years of age”. He reached Tangier again in November 1349. The conventional estimate of his travels is about 120,000 km.",
    ],
    ["《游记》原文，吉布英译", "The Rihla, trans. H. A. R. Gibb"],
    "1325—1349",
    { work: "Travels in Asia and Africa 1325–1354", author: "H. A. R. Gibb (trans.)", locator: "出发段落", url: "https://sourcebooks.fordham.edu/source/1354-ibnbattuta.asp" },
    "primary",
  ),
  f(
    "ibn-rihla",
    ["口述成书", "Dictated, not written"],
    ["伊本·白图泰的旅行记由伊本·朱赞根据其口述整理，并加入文学材料，约1355—1356年在马林王朝宫廷赞助下完成。它是旅行叙事，不能把每段都当作独立证实的亲历。", "Ibn Juzayy compiled Ibn Battuta’s travel narrative from his recollections and literary material under Marinid court patronage around 1355–1356. It is a travel account; not every episode is independently confirmed."],
    ["《大英百科全书》“Ibn Battuta”", "Encyclopaedia Britannica, “Ibn Battuta”"],
    "1355—1356",
    { work: "Ibn Battuta", author: "Encyclopaedia Britannica", locator: "词条", url: "https://www.britannica.com/biography/Ibn-Battuta" },
    "scholarly",
  ),
  f(
    "ibn-qadi",
    ["外乡人当法官", "A stranger made judge"],
    [
      "1333年9月到达印度，德里苏丹任命他为法官；1342年奉命出使中国；1343—1344年在马尔代夫再任法官。",
      "He reached India in September 1333 and the Sultan of Delhi made him a judge; in 1342 he was sent as envoy to China; in 1343–44 he served again as a judge, in the Maldives.",
    ],
    ["《大英百科全书》", "Encyclopaedia Britannica"],
    "1333—1344",
    { work: "Ibn Battuta", author: "Encyclopaedia Britannica", locator: "词条", url: "https://www.britannica.com/biography/Ibn-Battuta" },
    "scholarly",
  ),
  f(
    "ibn-paper",
    ["“手掌大的纸，盖着苏丹的印”", "“Paper the size of the palm, stamped with the sultan's seal”"],
    ["《游记》的中国部分描述了带印玺的纸币。这是旅行文本对元代货币的描述；伊本·白图泰的中国行程细节仍有讨论。", "The China section of the Rihla describes paper currency bearing official seals. This is what the travel text reports about Yuan money; details of Ibn Battuta’s Chinese itinerary remain debated."],
    ["《游记》吉布译本第4卷", "Rihla, trans. Gibb, vol. IV"],
    "约1345",
    { work: "Travels in Asia and Africa", author: "H. A. R. Gibb (trans.)", locator: "vol. IV, pp. 812–817", url: "https://bridgingcultures-muslimjourneys.org/items/show/84" },
    "primary",
  ),
  f(
    "ibn-cowrie",
    ["马尔代夫的钱长在海底", "In the Maldives, money grows in the sea"],
    [
      "伊本·白图泰记马尔代夫：“不用钱币，而用一种贝壳。他们在岸上捡来，埋进土里，等里面的肉烂尽。”",
      "On the Maldives: “The currency used instead of coin is the wada. This is sea shell-fish, which they take upon the shore, and then bury in the earth till the flesh is entirely wasted away.”",
    ],
    ["《游记》李氏1829年英译", "Rihla, trans. Lee (1829)"],
    "1343—1344",
    { work: "The Travels of Ibn Batuta", author: "Samuel Lee (trans.), 1829", locator: "“In the Maldives”", url: "https://franpritchett.com/00generallinks/ibnbatuta/08maldives.html" },
    "primary",
  ),
  f(
    "ibn-pirates",
    ["只剩一条裤子", "Left with nothing but his trousers"],
    [
      "前往中国途中，他被海盗劫掠：“他们剥光了我，绑起我……我身上除了一条裤子，什么也没留。”",
      "On the way to China, pirates stripped him: “They then stripped me of all I had, bound me … They left nothing on my body except my trousers.”",
    ],
    ["《游记》李氏英译“出使中国”", "Rihla, trans. Lee, “Embassy to China”"],
    "约1342—1344",
    { work: "The Travels of Ibn Batuta", author: "Samuel Lee (trans.), 1829", locator: "“Embassy to China”", url: "https://franpritchett.com/00generallinks/ibnbatuta/06china.html" },
    "primary",
  ),
  f(
    "ibn-bulghar",
    ["他可能没去过的地方", "A trip he probably never made"],
    ["罗斯·邓恩等研究者质疑《游记》中前往伏尔加保加利亚的行程，比较叙述、距离和时间后认为难以成立。这提醒读者区分文本自述与独立验证。", "Ross Dunn and other researchers question the Rihla’s claimed journey to Volga Bulghar on geographical and chronological grounds. A narrative claim and an independently verified visit are different kinds of evidence."],
    ["罗斯·邓恩《伊本·白图泰的历险》", "Ross Dunn, The Adventures of Ibn Battuta"],
    "1986",
    { work: "The Adventures of Ibn Battuta", author: "Ross E. Dunn", locator: "1986年版注释（转引自斯坦福 SHEG 教学材料）", url: "https://sheg.stanford.edu/sites/default/files/download-pdf/Ibn%20Battuta%20Student%20Materials_0.pdf" },
    "scholarly",
  ),
  f(
    "ibn-mother",
    ["回家时，母亲已经不在", "Home too late"],
    [
      "1349年回到丹吉尔时，他的母亲几个月前已经去世，现代传记作者归因于黑死病；父亲则早在十五年前离世。",
      "When he reached Tangier in 1349 his mother had died a few months earlier — modern biographers blame the Black Death. His father had died fifteen years before.",
    ],
    ["现代传记转述，非《游记》原文", "Modern biographies, not the Rihla's own wording"],
    "1349",
    { work: "Return Home: 1346–1349", author: "ORIAS, UC Berkeley", locator: "教学页", url: "https://www.khanacademy.org/humanities/whp-origins/era-5-the-first-global-age/x23c41635548726c4:other-materials-origins-era-5/a/read-ibn-battuta" },
    "scholarly",
  ),
];

const NAPOLEON: SourcedFact[] = [
  f(
    "nap-code",
    ["《民法典》：2281条", "The Civil Code: 2,281 articles"],
    ["1804年《法国民法典》有2281条，统一了许多民事规则并保护财产权。其平等原则有明显边界，尤其妻子的法律地位受到限制，不能表述为全体居民权利平等。", "The 1804 French Civil Code contained 2,281 articles, consolidated civil rules and protected property. Its equality had substantial limits, especially for married women; it did not grant equal rights to everyone."],
    ["法国国民教育部门的教学资料", "French Ministry of Education teaching resource"],
    "1804",
    { work: "Le Code civil", author: "ENSFEA（法国国民教育）", locator: "fiche 1", url: "https://cronosetgaia.ensfea.fr/wp-content/uploads/sites/14/2019/07/GAP-Fiche-1ere-code-civil_2019.pdf" },
    "scholarly",
  ),
  f(
    "nap-code-women",
    ["法典里的“妻子应当服从”", "“The wife owes obedience to her husband”"],
    [
      "1804年《民法典》第213条：“丈夫应保护妻子，妻子应服从丈夫。”第214条：妻子应随丈夫所选定的住所。“人人平等”在1804年并不包括妻子。",
      "Article 213 of the 1804 Code: “The husband owes protection to his wife, the wife obedience to her husband.” Article 214: she must follow him to the home he chooses. Equality in 1804 did not include wives.",
    ],
    ["《法国民法典》1804年原文", "Code civil des Français (1804), original articles"],
    "1804",
    { work: "Code civil des Français", author: "法国立法机构", locator: "liv. I, tit. V, ch. VI, art. 213–214", url: "https://criminocorpus.org/en/landmarks/le-code-civil/civil/premier/v/vi/1864-07-18/" },
    "primary",
  ),
  f(
    "nap-louisiana",
    ["路易斯安那交易：1500万美元", "The Louisiana transaction: $15 million"],
    ["1803年法国同意以1500万美元向美国转让路易斯安那的主权声索，面积常估为约828000平方英里。条约没有征得当地原住民的同意；土地转让不等于这片土地无人居住。", "In 1803 France agreed to transfer its claim to Louisiana to the United States for $15 million, across an area commonly estimated at about 828,000 square miles. Indigenous peoples living there did not consent to this transaction."],
    ["1803年条约及财政公约；美国国家档案馆", "1803 treaty and financial conventions; U.S. National Archives"],
    "1803",
    {"work": "Louisiana Purchase Treaty (1803)", "author": "U.S. National Archives", "locator": "Treaty and two financial conventions, 30 April 1803", "url": "https://www.archives.gov/milestone-documents/louisiana-purchase-treaty"},
    "primary",
  ),
  f(
    "nap-blockade",
    ["大陆封锁体系", "The Continental System"],
    [
      "1806年11月《柏林敕令》禁止与英国贸易，1807年两道《米兰敕令》加码。结果是走私猖獗，拿破仑自己的海关收受贿赂，欧洲大陆的工业也受到重创。",
      "The Berlin Decree (November 1806) banned trade with Britain; two Milan decrees in 1807 tightened it. Smuggling became rampant, Napoleon's own customs officers took bribes, and continental industries were hit hard.",
    ],
    ["世界史百科全书", "World History Encyclopedia"],
    "1806—1807",
    { work: "Continental System", author: "World History Encyclopedia", locator: "词条", url: "https://www.worldhistory.org/Continental_System/" },
    "scholarly",
  ),
  f(
    "nap-metre",
    ["米最初怎样定义？", "How was the metre first defined?"],
    ["1791年的米制方案以经巴黎的子午线上北极至赤道距离的一千万分之一为基础。1799年制成铂制标准；这是历史定义，现代米由光速定义。", "The 1791 proposal based the metre on one ten-millionth of the pole-to-equator distance along the Paris meridian. A platinum standard followed in 1799. This is the historical definition; the modern metre is defined using the speed of light."],
    ["巴黎天文台专题文", "Paris Observatory, “The Meter: a Republican Measurement”"],
    "1791—1799",
    { work: "The Meter: a Republican Measurement", author: "Observatoire de Paris", locator: "专题 PDF", url: "https://observatoiredeparis.psl.eu/IMG/article_PDF/The-meter-a-republican_a3044.pdf" },
    "scholarly",
  ),
  f(
    "nap-spy",
    ["被当成间谍的测量员", "Surveyors arrested as spies"],
    [
      "德拉布里和梅尚从敦刻尔克量到巴塞罗那，历时七年。两人都曾被当作间谍逮捕；战争爆发后，梅尚被困在巴塞罗那。",
      "Delambre and Méchain surveyed the meridian from Dunkirk to Barcelona over seven years. Both were arrested as spies; when war broke out, Méchain was detained in Barcelona.",
    ],
    ["肯·奥尔德《万物的尺度》", "Ken Alder, The Measure of All Things"],
    "1792—1799",
    { work: "The Mis-measure of All Things", author: "Ken Alder", locator: "Invention & Technology 18/2 (2002)", url: "https://www.inventionandtech.com/content/mis-measure-all-things-1" },
    "scholarly",
  ),
  f(
    "nap-mesures",
    ["米制用了四十年才推行", "The metric system took forty years"],
    [
      "1812年2月，拿破仑颁布法令，允许使用以旧名称命名的“日常用尺”（按米制换算）；直到1837年7月4日的法律才规定，自1840年1月1日起其他一切度量衡一律禁止。",
      "In February 1812 Napoleon decreed “customary measures” — old names, metric sizes. Not until the law of 4 July 1837 was every other weight and measure banned, from 1 January 1840.",
    ],
    ["法国经济部“米的历史”", "French Ministry of Economy, “Histoire du mètre”"],
    "1812—1840",
    { work: "Histoire du mètre", author: "法国经济部", locator: "专题页", url: "https://metrologie.entreprises.gouv.fr/fr/point-d-histoire/histoire-du-metre" },
    "scholarly",
  ),
  f(
    "nap-lycee",
    ["lycée：沿用学园的名字", "The lycée: a name inherited from a school"],
    [
      "1802年5月1日的法律创办了 lycée。这个词来自希腊语 Lukeion——亚里士多德在雅典任教的吕克昂学园。",
      "The law of 1 May 1802 created the lycées. The word comes from the Greek Lukeion — the Lyceum, Aristotle's school in Athens.",
    ],
    ["里昂高师 lycée 两百周年专题", "ENS de Lyon, bicentenary page on the lycées"],
    "1802",
    { work: "1802-2002, le bicentenaire des lycées", author: "ENS de Lyon", locator: "专题页", url: "https://rhe.ish-lyon.cnrs.fr/?q=lycees" },
    "scholarly",
  ),
  f(
    "nap-height",
    ["“矮”的误会", "The height myth"],
    [
      "拿破仑大约身高1.68—1.70米，在当时的法国男性里属于平均或偏上。“矮个子”的形象主要来自英国漫画和法英两国的单位换算。",
      "Napoleon was about 1.68–1.70 m — average or taller for a Frenchman of his day. The “short” image comes mainly from British caricature and confusion between French and English units.",
    ],
    ["《大英百科全书》“Was Napoleon Short?”", "Britannica, “Was Napoleon Short?”"],
    "19世纪 / 1800s",
    { work: "Was Napoleon Short?", author: "A. Zelazko, Britannica", locator: "专题", url: "https://www.britannica.com/story/was-napoleon-short" },
    "scholarly",
  ),
  f(
    "nap-gillray",
    ["吉尔雷的“小波尼”", "Gillray's “Little Boney”"],
    [
      "1803年，英国漫画家詹姆斯·吉尔雷发表《躁狂咆哮——或小波尼大发雷霆》，画中的拿破仑掀翻家具。这张脸流传了两百年。",
      "In 1803 the British printmaker James Gillray published “Maniac-raving's — or — Little Boney in a strong fit”, showing Napoleon mid-tantrum, flipping furniture. The image has lasted two centuries.",
    ],
    ["《大英百科全书》；美国国会图书馆藏画", "Britannica; Library of Congress print collection"],
    "1803",
    { work: "Was Napoleon Short?", author: "A. Zelazko, Britannica", locator: "专题（附国会图书馆藏画）", url: "https://www.britannica.com/story/was-napoleon-short" },
    "scholarly",
  ),
  f(
    "nap-eroica",
    ["《英雄交响曲》被划掉的题献", "The Eroica's scratched-out dedication"],
    [
      "贝多芬把《第三交响曲》题献给波拿巴。1804年听说他称帝后，据学生里斯回忆，他撕掉了标题页；现存乐谱上“intitolata Bonaparte”一词被刮去。",
      "Beethoven dedicated his Third Symphony to Bonaparte. On hearing he had declared himself Emperor (1804), he tore up the title page — so his pupil Ferdinand Ries recalled — and the surviving copy shows “intitolata Bonaparte” scraped away.",
    ],
    ["里斯《贝多芬传略》(1838)；现存乐谱", "F. Ries, Biographische Notizen (1838); surviving score"],
    "1804",
    { work: "Biographische Notizen über Beethoven", author: "Ferdinand Ries", locator: "Eroica 章", url: "https://www.lvbeethoven.org/opus055/" },
    "primary",
  ),
  f(
    "nap-jacquard-visit",
    ["拿破仑与雅卡尔织机", "Napoleon and the Jacquard loom"],
    [
      "1801年，雅卡尔展出了他的织机并取得专利。1805年拿破仑参观了他的工坊；1806年，里昂市给他终身年金3000法郎，作为交换，他的发明进入公有领域。",
      "Jacquard exhibited his loom and took a patent in 1801. Napoleon visited his workshop in 1805; in 1806 the city of Lyon granted him a life pension of 3,000 francs, and in exchange his inventions passed into the public domain.",
    ],
    ["法国国家档案馆", "FranceArchives (Musée des arts et métiers)"],
    "1801—1806",
    { work: "Joseph-Marie Charles, dit Jacquard", author: "A.-L. Carré, Musée des arts et métiers", locator: "FranceArchives 人物页", url: "https://francearchives.gouv.fr/pages_histoire/39273" },
    "scholarly",
  ),
  f(
    "nap-glory",
    ["“什么也抹不掉的，是我的法典”", "“What nothing will erase … is my Code”"],
    [
      "据拉斯卡斯《圣赫勒拿岛回忆录》，拿破仑晚年说：“我真正的光荣，不是打了四十场胜仗。滑铁卢会抹去这一切的记忆。什么也抹不掉的，是我的民法典。”",
      "According to Las Cases, Napoleon said at Saint Helena: “My true glory is not to have won forty battles. Waterloo will erase the memory of so many victories. What nothing will erase … is my Code.”",
    ],
    ["拉斯卡斯《圣赫勒拿岛回忆录》", "Las Cases, Mémorial de Sainte-Hélène"],
    "1823",
    { work: "Mémorial de Sainte-Hélène", author: "Emmanuel de Las Cases", locator: "1823年版", url: "https://www.vie-publique.fr/discours/148887-discours-de-m-jacques-chirac-president-de-la-republique-sur-le-code-c" },
    "primary",
  ),
];

const ADA: SourcedFact[] = [
  f(
    "ada-notoriginate",
    ["“它不配说自己能创造任何东西”", "“No pretensions whatever to originate any thing”"],
    [
      "1843年《译者注记》Note G：“分析机不配说自己能创造任何东西。它只能做我们知道如何命令它去做的事。”",
      "Note G (1843): “The Analytical Engine has no pretensions whatever to originate any thing. It can do whatever we know how to order it to perform.”",
    ],
    ["1843年《译者注记》Note G", "Notes by the Translator (1843), Note G"],
    "1843",
    {"work": "Notes by the Translator", "author": "Ada Lovelace", "locator": "Note G (1843)", "url": "https://en.wikisource.org/wiki/Scientific_Memoirs/3/Sketch_of_the_Analytical_Engine_invented_by_Charles_Babbage,_Esq./Notes_by_the_Translator"},
    "primary",
  ),
  f(
    "ada-music",
    ["机器也许能作曲", "A machine might compose music"],
    [
      "Note A：“分析机也许能创作精巧而科学的音乐作品，复杂与宏大的程度不受限制。”她预见的不只是算术。",
      "Note A: the Engine “might compose elaborate and scientific pieces of music of any degree of complexity or extent”. She saw more than sums.",
    ],
    ["1843年《译者注记》Note A", "Notes by the Translator (1843), Note A"],
    "1843",
    {"work": "Notes by the Translator", "author": "Ada Lovelace", "locator": "Note A (1843)", "url": "https://en.wikisource.org/wiki/Scientific_Memoirs/3/Sketch_of_the_Analytical_Engine_invented_by_Charles_Babbage,_Esq./Notes_by_the_Translator"},
    "primary",
  ),
  f(
    "ada-weave",
    ["“织出代数图案”", "“Weaves algebraical patterns”"],
    [
      "Note A：“我们最恰当地说，分析机织出代数图案，正如雅卡尔织机织出花与叶。”这句话是洛芙莱斯写的。",
      "Note A: “We may say most aptly that the Analytical Engine weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves.” The sentence is Lovelace's.",
    ],
    ["《科学回忆录》第3卷 Note A", "Scientific Memoirs vol. 3, Note A"],
    "1843",
    { work: "Quotations by Ada Lovelace", author: "MacTutor History of Mathematics", locator: "Note A 引文", url: "https://mathshistory.st-andrews.ac.uk/Biographies/Lovelace/quotations/" },
    "primary",
  ),
  f(
    "ada-analyst",
    ["“像我将要成为的分析家那样”", "“Such a Poet as I shall be an Analyst”"],
    [
      "1843年，阿达在给巴贝奇的信里写道：“我不相信我父亲曾经是、或曾经可能是一位诗人，像我将要成为的分析家那样。”",
      "In 1843 Ada wrote to Charles Babbage: “I do not believe that my father was (or ever could have been) such a Poet as I shall be an Analyst; (& Metaphysician).”",
    ],
    ["1843年致巴贝奇信", "Letter to Charles Babbage, 1843"],
    "1843",
    { work: "Ada King, Countess of Lovelace", author: "English Heritage", locator: "蓝牌（blue plaque）条目", url: "https://www.english-heritage.org.uk/visit/blue-plaques/ada-byron" },
    "primary",
  ),
  f(
    "ada-parallel",
    ["“平行四边形公主”", "The Princess of Parallelograms"],
    [
      "阿达的母亲安纳贝拉·米尔班克酷爱数学，拜伦叫她“平行四边形公主”。正是她坚持让女儿从小学习数学。",
      "Ada's mother, Annabella Milbanke, loved mathematics; Byron called her “the Princess of Parallelograms”. It was she who insisted her daughter be taught maths from childhood.",
    ],
    ["沃尔弗拉姆《解开阿达·洛芙莱斯之谜》", "Stephen Wolfram, “Untangling the Tale of Ada Lovelace”"],
    "19世纪10年代 / 1810s",
    { work: "Untangling the Tale of Ada Lovelace", author: "Stephen Wolfram", locator: "2015年博文", url: "https://writings.stephenwolfram.com/2015/12/untangling-the-tale-of-ada-lovelace/" },
    "scholarly",
  ),
  f(
    "ada-notes-length",
    ["注释比论文长三倍", "Notes three times the length of the paper"],
    [
      "梅纳布雷亚的论文发表于1842年10月，阿达的译文和注释发表于1843年9月；她的注释约为原文的三倍。",
      "Menabrea's paper appeared in October 1842; Ada's translation and Notes in September 1843. Her Notes run to about three times the length of the original.",
    ],
    ["Fuegi & Francis 对《注记》的研究", "Fuegi & Francis on the 1843 Notes"],
    "1842—1843",
    { work: "Lovelace & Babbage and the Creation of the 1843 “Notes”", author: "J. Fuegi & J. Francis", locator: "论文", url: "https://www.scss.tcd.ie/brian.coghlan/repository/J_Byrne/A_Lovelace/J_Fuegi_&_J_Francis_2003.pdf" },
    "scholarly",
  ),
  f(
    "ada-bernoulli",
    ["伯努利数的操作表", "A table of operations for Bernoulli numbers"],
    ["1843年Note G展示了为分析机计算伯努利数安排的操作表。机器当时没有建成，所以这是程序设计说明，不能说分析机已经执行过这张表。", "Note G (1843) presents a table of operations intended to compute Bernoulli numbers with the Analytical Engine. The machine was unbuilt, so this documents a proposed computation, not an executed machine run."],
    ["Note G 的图表", "The diagram in Note G"],
    "1843",
    {"work": "Notes by the Translator", "author": "Ada Lovelace", "locator": "Note G, diagram for the computation of Bernoulli numbers (1843)", "url": "https://en.wikisource.org/wiki/Scientific_Memoirs/3/Sketch_of_the_Analytical_Engine_invented_by_Charles_Babbage,_Esq./Notes_by_the_Translator"},
    "primary",
  ),
  f(
    "ada-quagmire",
    ["“泥潭与麻烦”", "“Quagmire & botheration”"],
    [
      "1843年7月，阿达在给巴贝奇的信里写道：“我陷入了极惊人的泥潭与麻烦之中——和这些数字。”每一个被习题卡住的人都懂。",
      "In July 1843 Ada wrote to Babbage: “I am in much dismay at having got into so amazing a quagmire & botheration with these Numbers.” Anyone stuck on a problem set knows the feeling.",
    ],
    ["1843年7月致巴贝奇信", "Letter to Charles Babbage, July 1843"],
    "1843",
    { work: "Untangling the Tale of Ada Lovelace", author: "Stephen Wolfram", locator: "2015年博文（引 1843 年 7 月书信）", url: "https://writings.stephenwolfram.com/2015/12/untangling-the-tale-of-ada-lovelace/" },
    "primary",
  ),
  f(
    "ada-cards-1836",
    ["穿孔卡片与分析机", "Punched cards and the Analytical Engine"],
    ["分析机的设计采用穿孔卡片来控制操作，受雅卡尔织造装置启发。洛芙莱斯1843年注记明确比较两者。这里的卡片与机器内部储存程序不是同一个概念。", "The Analytical Engine design used punched cards to control operations, drawing on Jacquard weaving. Lovelace explicitly compared them in her 1843 Notes. External instruction cards are not the same as a program stored in computer memory."],
    ["洛芙莱斯1843年注记Note A", "Lovelace’s 1843 Notes, Note A"],
    "1843",
    {"work": "Notes by the Translator", "author": "Ada Lovelace", "locator": "Note A, Jacquard comparison (1843)", "url": "https://en.wikisource.org/wiki/Scientific_Memoirs/3/Sketch_of_the_Analytical_Engine_invented_by_Charles_Babbage,_Esq./Notes_by_the_Translator"},
    "primary",
  ),
  f(
    "ada-debate",
    ["“第一位程序员”之争", "The “first programmer” debate"],
    ["洛芙莱斯1843年的Note G发表了分析机操作表，她与巴贝奇的合作有书信和草稿等材料支持。“第一位程序员”的称号取决于怎样定义程序、发表与合作贡献，史家有不同解读。", "Lovelace published the Note G operations table in 1843, in a collaboration with Babbage documented in letters and drafts. The label “first programmer” depends on definitions of programming, publication and collaborative contribution; historians interpret it differently."],
    ["斯韦德、米萨等的研究", "Swade, Bromley and Misa on the Notes"],
    "2010年代 / 2010s",
    { work: "Was Ada Lovelace Actually the First Programmer?", author: "Doron Swade; Thomas J. Misa", locator: "CACM; Misa, Ada's Legacy (2016)", url: "https://cacm.acm.org/blogcacm/was-ada-lovelace-actually-the-first-programmer/" },
    "scholarly",
  ),
  f(
    "ada-portrait",
    ["两万四千张卡片织出的肖像", "A portrait woven with 24,000 cards"],
    [
      "1839年，里昂的迪迪耶·珀蒂公司用约24000张打孔卡片织出雅卡尔的丝绸肖像。巴贝奇拥有一幅；另一幅现藏于美国化学遗产基金会。",
      "In 1839 the Lyon firm Didier Petit & Co. used about 24,000 punched cards to weave a silk portrait of Jacquard. Babbage owned one; another is held by the Science History Institute.",
    ],
    ["《Distillations》“法国联系”", "Distillations, “The French Connection”"],
    "1839",
    { work: "The French Connection", author: "B. Gross, Distillations", locator: "2015", url: "https://www.lifesciencesfoundation.org/stories/magazine/the-french-connection/" },
    "scholarly",
  ),
  f(
    "ada-unfinished",
    ["分析机从未建成", "The Analytical Engine was never built"],
    ["巴贝奇的完整分析机没有在他生前建成。洛芙莱斯1843年的注记讨论的是设计中的机器，不能把它与后来建造的差分机混同。", "Babbage’s complete Analytical Engine was not built in his lifetime. Lovelace’s 1843 Notes discuss a proposed machine, which must be distinguished from the Difference Engine later constructed."],
    ["伦敦科学博物馆", "Science Museum, London"],
    "1871",
    {"work": "Imagining AI — Babbage & Lovelace", "author": "History of Science Museum, University of Oxford", "locator": "The unbuilt Analytical Engine and the 1843 Notes", "url": "https://hsm.ox.ac.uk/node/2750441"},
    "scholarly",
  ),
  f(
    "ada-lang",
    ["Ada 语言与 MIL-STD-1815", "The Ada language and MIL-STD-1815"],
    [
      "1979年，美国国防部把新的编程语言命名为 Ada，标准号 MIL-STD-1815——她的出生年份。",
      "In 1979 the US Department of Defense named its new programming language Ada, with the standard number MIL-STD-1815 — the year of her birth.",
    ],
    ["Ada 资源协会说明", "Ada Resource Association"],
    "1979",
    { work: "Ada Overview", author: "Ada Resource Association", locator: "MIL-STD-1815" },
    "scholarly",
  ),
];

const WEAVING: SourcedFact[] = [
  f(
    "weave-jinguan",
    ["锦官城与锦里", "The Brocade Officer's city"],
    ["《华阳国志·蜀志》记述成都的锦官故城与濯锦、锦里传统。这可说明成都的织锦文化与地名记忆，不能说成都这个城市名本身来自洗锦。", "The Chronicle of Huayang describes Chengdu’s former Brocade Officer precinct and brocade-washing traditions. This connects textile culture with local place-names; it does not derive the name Chengdu itself from washing brocade."],
    ["常璩《华阳国志·蜀志》原文", "Chang Qu, Chronicle of Huayang, original text"],
    "晋 / Jin dynasty",
    { work: "华阳国志", author: "常璩", locator: "卷3 蜀志", url: "https://scsqw.cn/whzh/slzc1/content_58895" },
    "primary",
  ),
  f(
    "weave-laoguanshan",
    ["老官山汉墓的织机模型", "The loom models of Laoguanshan"],
    [
      "2012—2013年，成都天回镇老官山西汉墓出土四部木质织机模型，国家文物局称之为“多综多蹑织机”，另有十多件彩绘木俑。",
      "Excavated in 2012–2013 from a Western Han tomb at Tianhui town, Chengdu: four wooden model looms, described by China's National Cultural Heritage Administration as multi-heddle, multi-treadle looms, with more than ten painted wooden figurines.",
    ],
    ["中国丝绸博物馆对出土模型的复原研究", "China National Silk Museum reconstruction study of the excavated models"],
    "西汉 / Western Han",
    {"work": "成都老官山汉墓出土提花织机的复原研究", "author": "龙博，中国丝绸博物馆", "locator": "2021-04-15；四部织机模型与十五件木俑", "url": "https://www.chinasilkmuseum.com/ngcxg/info_11.aspx?itemid=28182"},
    "primary",
  ),
  f(
    "weave-mawangdui",
    ["49克的纱衣", "A 49-gram robe"],
    [
      "1972年，长沙马王堆一号汉墓出土直裾素纱单衣，仅重49克（曲裾款48克）——大致是一颗鸡蛋的重量。",
      "In 1972 the Han tomb No. 1 at Mawangdui, Changsha, yielded a straight-hem gauze robe weighing just 49 grams (the curved-hem one is 48) — roughly the weight of an egg.",
    ],
    ["湖南博物院藏品页", "Hunan Museum, collection page"],
    "西汉 / Western Han",
    { work: "直裾素纱单衣", author: "湖南博物院", locator: "藏品页", url: "https://www.hnmuseum.com/zh-hans/zuixintuijie/%E7%9B%B4%E8%A3%BE%E7%B4%A0%E7%BA%B1%E5%8D%95%E8%A1%A3" },
    "primary",
  ),
  f(
    "weave-jing-wei",
    ["先有经，后有纬", "First the warp, then the weft"],
    [
      "《说文解字》释“经”为“织从丝也”，段玉裁注：“织之从丝谓之经，必先有经而后有纬。”汉语里“经典”的经，本来就是织机上竖直的线。",
      "Xu Shen's dictionary defines jing (经) as the vertical threads of a weave; Duan Yucai adds: “The vertical threads are called jing — there must be jing before there can be wei.” The jing of “classic” is literally a warp thread.",
    ],
    ["许慎《说文解字》糸部；段玉裁注", "Shuowen Jiezi, radical 糸; Duan Yucai's commentary"],
    "约100年 / c. 100 CE",
    { work: "说文解字", author: "许慎；段玉裁注", locator: "糸部“經”", url: "https://www.zdic.net/hans/%E7%BB%8F" },
    "primary",
  ),
  f(
    "weave-text",
    ["text 的本义是“编织物”", "“Text” originally meant “thing woven”"],
    [
      "英语 text 来自拉丁语 textus，本义“编织物、纹理”，词根 texere 即“编织”。texture、context、tissue 同源。",
      "English “text” comes from Latin textus, “thing woven”, from texere, “to weave”. Texture, context and tissue share the root.",
    ],
    ["《在线词源词典》", "Online Etymology Dictionary"],
    undefined,
    { work: "Online Etymology Dictionary", author: "Douglas Harper", locator: "“text (n.)”", url: "https://www.etymonline.com/word/text" },
    "scholarly",
  ),
  f(
    "weave-punchline",
    ["打孔卡片的前史", "Before Jacquard"],
    [
      "1725年布雄用打孔纸带，1728年法尔孔用打孔卡片，1745年沃康松造出自动织机；1801年雅卡尔展出织机并取得专利，1805年取得改进型专利。",
      "Bouchon used a perforated paper roll in 1725, Falcon perforated cards in 1728, Vaucanson built an automated loom in 1745; Jacquard exhibited and patented his loom in 1801 and an improved version in 1805.",
    ],
    ["伦敦科学博物馆藏法尔孔织机模型", "Science Museum Group, model of Falcon's loom"],
    "1725—1805",
    { work: "Model of Falcon's loom, 1728", author: "Science Museum Group", locator: "藏品页", url: "https://collection.sciencemuseumgroup.org.uk/objects/co44927" },
    "scholarly",
  ),
  f(
    "weave-drawboy",
    ["花楼上的提花小厮", "The draw-boy on the loom tower"],
    [
      "宋应星《天工开物·乃服·花机式》记花楼机：“提花小厮坐立花楼架木上。”织一匹花，要两个人——一个在下面投梭，一个在上面提经。",
      "Song Yingxing's Tiangong Kaiwu describes the pattern loom: “The pattern-lifting boy sits or stands on the loom tower.” Figured silk took two people — one throwing the shuttle below, one lifting warp threads above.",
    ],
    ["《天工开物》原文", "Tiangong Kaiwu, original text"],
    "1637",
    { work: "天工开物", author: "宋应星", locator: "卷上《乃服·花机式》", url: "https://m.gushiwen.cn/guwen/bookv_fde457a87937.aspx" },
    "primary",
  ),
  f(
    "weave-canuts",
    ["被换掉的，是花楼上那个人", "What the loom replaced was the boy on the tower"],
    ["雅卡尔装置让卡片控制提经，减少了对专门提花助手的需要。里昂丝工1831年和1834年的起义涉及工资与劳动关系，不能简单说是反对机器。雅卡尔遭袭等轶事也须与可靠记录区分。", "Jacquard control reduced the need for a separate draw-boy to select warp threads. Lyon’s silk-worker uprisings in 1831 and 1834 involved wages and labour relations; they should not be reduced to opposition to machinery. Stories of attacks on Jacquard require separate verification."],
    ["技术与劳工史比较；轶事须另行核实", "Technology and labour history; anecdotes require separate verification"],
    "1831—1834",
    { work: "Distributed Intelligence: Silk Weaving and the Jacquard Mechanism", author: "转引 F. Jarrige (2009)", locator: "论文 PDF", url: "https://pdfs.semanticscholar.org/4f28/1ec7c2f7860fa28ecf82f0bd0c97d7c337f5.pdf" },
    "traditional",
  ),
  f(
    "weave-zhuge",
    ["“决敌之资，唯仰锦耳”", "“For war we rely on brocade alone”"],
    [
      "《诸葛亮集》佚文：“今民贫国虚，决敌之资，唯仰锦耳。”这段话靠《太平御览》卷八百一十五的引用流传下来。",
      "A lost fragment of Zhuge Liang's writings: “The people are poor and the state is empty; for the means to meet the enemy we look to brocade alone.” It survives because the later encyclopedia Taiping Yulan quotes it.",
    ],
    ["《诸葛亮集》佚文，见《太平御览》卷815", "Lost text of Zhuge Liang, preserved in the Taiping Yulan"],
    "三国 / Three Kingdoms",
    { work: "太平御览", author: "李昉等", locator: "卷815 布帛部·锦，引《诸葛亮集》", url: "https://www.shidianguji.com/mingju/7621909610270834697" },
    "primary",
  ),
  f(
    "weave-hanshu",
    ["一女不织，或受之寒", "If one woman does not weave, someone goes cold"],
    [
      "《汉书·食货志》引贾谊疏：“一夫不耕，或受之饥；一女不织，或受之寒。”志的开头把“食”与“货”——粮食与布帛——并列为国家的两大支柱。",
      "The Book of Han quotes Jia Yi: “If one man does not plough, someone will go hungry; if one woman does not weave, someone will go cold.” Its opening pairs grain and cloth as the two pillars of the state.",
    ],
    ["班固《汉书·食货志》原文", "Book of Han, “Food and Money”, original text"],
    "东汉 / Eastern Han",
    { work: "汉书", author: "班固", locator: "卷二十四上 食货志", url: "http://ewenyan.com/articles/hs/27.html" },
    "primary",
  ),
  f(
    "weave-niya",
    ["“五星出东方利中国”", "“When five stars appear in the east, it benefits China”"],
    [
      "1995年10月，中日联合考察队在新疆尼雅遗址发掘出织锦护臂，上有“五星出东方利中国”八字，年代为东汉末至魏晋。",
      "In October 1995 a Sino-Japanese team excavated a brocade armguard at Niya, Xinjiang, woven with the characters “When five stars appear in the east, it benefits China”. It dates from the late Eastern Han to the Wei–Jin period.",
    ],
    ["中国社会科学网；新疆维吾尔自治区博物馆", "Chinese Academy of Social Sciences; Xinjiang Museum"],
    "东汉末至魏晋 / Late Eastern Han–Wei–Jin",
    { work: "五星出东方利中国", author: "中国社会科学网", locator: "报道", url: "https://cssn.cn/kgxc/kgxc_bwzc/202210/t20221031_5557316.shtml" },
    "primary",
  ),
  f(
    "weave-hollerith",
    ["1890年：卡片数清了美国", "1890: punched cards count a nation"],
    [
      "霍勒瑞斯发明打孔卡片制表机，赢得了1890年美国人口普查的合同。从织机到统计，卡片换了工作。",
      "Hollerith invented the punched-card tabulator and won the contract to tabulate the 1890 US Census. The card had changed jobs — from loom to statistics.",
    ],
    ["美国人口普查局史料", "US Census Bureau history"],
    "1890",
    { work: "About the 1890 Decennial Census", author: "U.S. Census Bureau", locator: "Hollerith electric tabulating system", url: "https://www.census.gov/programs-surveys/decennial-census/decade/1890/about-1890.html" },
    "scholarly",
  ),
  f(
    "weave-satin",
    ["satin 与刺桐：有争议的词源", "Satin and Zayton: a disputed etymology"],
    ["satin 经法语进入英语。有词源解释将它联系到阿拉伯语的刺桐地名，另一些解释则追溯到拉丁语 seta（丝绸）。《在线词源词典》列出分歧，不能将其中一个版本当作已定论的文化传播故事。", "English satin came through French. One proposed origin links it to the Arabic name Zayton; another derives it from Latin seta, silk. The Online Etymology Dictionary records competing accounts, so neither should be presented as a settled cultural transmission story."],
    ["《在线词源词典》转述《牛津英语词典》", "Online Etymology Dictionary, reporting the OED"],
    undefined,
    { work: "satin", author: "Online Etymology Dictionary", locator: "词条", url: "https://www.etymonline.com/word/satin" },
    "traditional",
  ),
  f(
    "weave-metre-1875",
    ["全世界的米，中国的米", "One metre for the world"],
    [
      "1875年5月20日《米制公约》签署。中国于1929年2月16日公布《度量衡法》采用米制，1959年国务院确定米制为我国的基本计量制度。",
      "The Metre Convention was signed on 20 May 1875. China adopted the metric system by the Weights and Measures Law of 16 February 1929, and in 1959 the State Council confirmed it as the country's basic system.",
    ],
    ["国际计量局；国务院命令", "BIPM; State Council of the PRC"],
    "1875—1959",
    { work: "The Metre Convention；关于统一计量制度的命令", author: "BIPM；国务院", locator: "1959年命令", url: "https://www.samr.gov.cn/jls/zcfg/jlfg/art/2023/art_ae845eb2f7de414c958188ec617d7f5b.html" },
    "scholarly",
  ),
];

export const SOURCED_FACTS: Record<string, SourcedFact> = Object.fromEntries(
  [...CONFUCIUS, ...DU_FU, ...IBN_BATTUTA, ...NAPOLEON, ...ADA, ...WEAVING].map(
    (fact) => [fact.id, fact],
  ),
);

export function fact(id: string): SourcedFact {
  const found = SOURCED_FACTS[id];
  if (!found) throw new Error(`Unknown fact id: ${id}`);
  return found;
}
