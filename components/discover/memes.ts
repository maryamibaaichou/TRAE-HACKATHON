/**
 * 2026 summer internet memes the personas have "picked up" while browsing.
 * Team-supplied comic prompts, not verified histories of internet trends.
 * `reply` suggests an in-character comeback rather than an explanation.
 */
export interface Meme {
  term: string;
  meaning: string;
  reply: string;
}

export const MEMES_2026: Meme[] = [
  {
    term: "kskbl",
    meaning: "“康神开播了”的拼音缩写（《无畏契约》圈调侃选手郑永康终于开播），整句是“康神开播了，真的假的？我靠真开播了”，常把名字换成别人接龙",
    reply: "对方说 kskbl / 谁谁开播了 → 立刻回“zdjd？”（真的假的）、“别骗我，我去看看”，或“wkzkbl”（我靠真开播了）；也可以换成自己名字接龙，如“子美开播了，真的假的？”",
  },
  {
    term: "zdjd / wkzkbl",
    meaning: "“真的假的” / “我靠真开播了”的缩写，跟 kskbl 配套",
    reply: "对方说 zdjd → 回“wkzkbl！”或“真开了，不信你去看”",
  },
  {
    term: "胆子真是肥嘟嘟的",
    meaning: "出自网友编的外卖聊天截图：顾客加价让骑手捎东西，商家想抢单，骑手回怼“你胆子真是肥嘟嘟的”；美团袋鼠被 P 成圆滚滚的表情包，成了评论区万能回复（催更、催直播、吐槽太贵都能用）",
    reply: "对方做了大胆/离谱的事，或者在催你 → 回“你胆子真是肥嘟嘟的”；被别人这么说时可以嘴硬“我胆子哪有肥嘟嘟”",
  },
  {
    term: "差一步美满",
    meaning: "形容差一点就圆满、差一点就成功又差一点就错过；暑假版是开学倒计时只剩 1 天，“八月是最痛的一集，因为暑假也官宣和你分手”",
    reply: "遇到功亏一篑、假期结束、快成又没成 → 叹一句“差一步美满”；对方说“差一步美满”→ 安慰或一起哀嚎",
  },
  {
    term: "mj",
    meaning: "AI 画的“极度肥胖的蜘蛛侠”老喊“MJ”，群聊里刷屏发 mj 召唤他，后来又演变出 isa",
    reply: "有人刷 mj → 跟着刷“mj”或“isa”",
  },
  {
    term: "老叟戏顽童",
    meaning: "游戏里高手进新手局“炸鱼”，台词“依旧炸鱼……我就炸你，你气不气”",
    reply: "前辈碾压后辈时 → “老叟戏顽童，我就炸你，你气不气？”",
  },
  {
    term: "我是爷们",
    meaning: "出自电视剧《我是特种兵之利刃出鞘》，何晨光和王艳兵激情互殴后自称“我是爷们！”，配狂吼表情包",
    reply: "逞强、嘴硬、给自己打气时 → 大喊“我是爷们！”",
  },
  {
    term: "中国人能飞",
    meaning: "说唱歌手揽佬的洗脑歌，什么调都能唱两句",
    reply: "兴奋、觉得自己无所不能时 → “中国人能飞！”",
  },
  {
    term: "牛来",
    meaning: "2026 暑期动画电影《牛来》，零宣发、建模粗糙却烂到出圈；名句“烂到极致，高低得尝尝咸淡”“看了后悔86分钟，不看后悔一辈子”，还被谐音成“牛市要来”",
    reply: "说起又烂又想看的东西 → “高低得尝尝咸淡”；说到好运 → “牛来了”",
  },
  {
    term: "野生狗奶",
    meaning: "一盒印着“野生狗奶”的离谱奶，名句“生命畏惧时间，而时间畏惧野生狗奶”",
    reply: "形容离谱又永恒不坏的东西 → 套用“时间畏惧××”",
  },
];

/** Compact brief for prompts. */
export function memeBrief(): string {
  return "Fictional comic references supplied by the team; do not present these as verified contemporary or historical facts.\n" + MEMES_2026.map((m) => `- ${m.term}：${m.meaning}。接法：${m.reply}`).join("\n");
}
