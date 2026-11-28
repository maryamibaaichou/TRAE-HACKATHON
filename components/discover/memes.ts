/**
 * 2026 summer internet memes the personas have "picked up" while browsing.
 * Used to brief the AI when it answers comments on Moments, so replies can play along.
 * Team-supplied comic prompts, not verified histories of internet trends.
 */
export interface Meme {
  term: string;
  meaning: string;
  use: string;
}

export const MEMES_2026: Meme[] = [
  { term: "mj", meaning: "源自网上爆火的“极度肥胖的蜘蛛侠”AI 图，他老喊“MJ”；群聊里刷屏发 mj 召唤蜘蛛侠，后来又演变出 isa", use: "群里有人刷屏、起哄时跟一句 mj" },
  { term: "kskbl", meaning: "“康神开播了”的拼音缩写，《无畏契约》圈调侃选手郑永康（ZmjjKK）终于开直播；常配 zdjd（真的假的）、wkzkbl（我靠真开播了）", use: "某人难得露面、终于上线时说“kskbl，zdjd？”" },
  { term: "老叟戏顽童", meaning: "游戏里高手进低段位局“炸鱼”虐新手，台词“依旧炸鱼……我就炸你，你气不气”", use: "前辈轻松碾压后辈、大佬欺负小白时" },
  { term: "我是爷们", meaning: "出自电视剧《我是特种兵之利刃出鞘》，何晨光和王艳兵激情互殴后自称“我是爷们！”，配一张狂吼的表情包", use: "逞强、硬气、明明很怂还要嘴硬时" },
  { term: "胆子真是肥嘟嘟的", meaning: "源自一张外卖平台聊天截图，配上黄色袋鼠头像，被 P 成一大堆“肥嘟嘟袋鼠”表情包", use: "调侃别人胆子大、敢做离谱的事" },
  { term: "中国人能飞", meaning: "说唱歌手揽佬的歌曲/即兴，旋律极其洗脑，什么调都能唱上两句", use: "兴奋、夸张、觉得自己无所不能时喊一句" },
  { term: "牛来", meaning: "2026 暑期国产动画电影《牛来》，零宣发、建模粗糙却“烂到出圈”，网友说“烂到极致，高低得尝尝咸淡”“看了后悔86分钟，不看后悔一辈子”，还被谐音成“牛市要来”", use: "评价又烂又想看的东西，或期待好运来临" },
  { term: "野生狗奶", meaning: "一盒印着“野生狗奶”的离谱山寨奶，名句“生命畏惧时间，而时间畏惧野生狗奶”", use: "形容离谱又仿佛永恒不坏的东西" },
  { term: "差一步美满", meaning: "开学倒计时日历只剩 1 天；“八月是最痛的一集，因为暑假也官宣和你分手”", use: "好事差一点圆满、假期快结束、离成功只差一步时" },
];

/** Compact brief for prompts. */
export function memeBrief(): string {
  return "Fictional comic references supplied by the team; do not present these as verified contemporary or historical facts.\n" + MEMES_2026.map((m) => `- ${m.term}：${m.meaning}。用法：${m.use}`).join("\n");
}
