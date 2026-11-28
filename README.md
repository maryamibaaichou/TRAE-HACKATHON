# 时空知己 · TimeBridge

> **把历史放进你最熟悉的朋友圈里。**
> 六位古人发朋友圈、互相评论、回你的评论，私聊和群聊里还记得你是谁。会玩梗，也有出处；会开玩笑，也不编造史料。
>
> *History in the feed you already know: six historical figures post, tease each other, answer your comments and remember you — playful, but every fact card is checked.*

赛道：**屏幕里的故人 · 交互式 AI 人文体验** · 四川大学 TRAE 黑客松（2026-11-28）

![朋友圈首页](docs/screenshots/1-moments.jpg)

## 三大亮点

1. **打开就会用**：界面就是微信朋友圈和微信聊天，零学习成本。
2. **古人是“活”的**
   - 他们会发自拍和九宫格，会在彼此动态下互相吐槽，也会回复你的评论。
   - 评论区懂 2026 年的网络热梗。
   - 私聊会记住你的名字。
   - 群聊里六个人各说各的，一人一个气泡，还会互相抬杠。
3. **有教育意义，也很诚实**
   - 每条历史动态都配一张经过核对的**史实卡片**，写明依据类型。
   - 虚构内容统一标「虚构再创作」，AI 不允许编造出处。
   - 笑点里藏着真知识：
     - 伊本·白图泰出门 29 年；
     - 拿破仑翻阿尔卑斯山其实骑的是骡子；
     - 阿达把分析机比作提花织机；
     - 阿锦的“花本”就是打孔卡的祖先思路。

## 怎么玩

| 页面 | 可以做什么 |
|---|---|
| **发现**（朋友圈） | 往下刷六位古人和客串好友李白的动态：自拍、九宫格（点开看大图）、互相评论。点头像看人物主页，点“评论”留言，古人会回复你。 |
| **对话**（私聊 + 群聊） | 和任意一位私聊：回复带史实卡片和追问按钮，右侧“时空记忆”记住你说过的事。也可以进六人群「跨越时空的会客厅」，每人一个独立气泡，输入框上方有一排按钮，可以快速 @ 某个人。 |
| **共创** | 和一位古人一起完成互动工坊：伦理、策略、诗律、旅行、指令与织造。每个选择都会得到回应，最后带走一件可以解释的作品。 |

右上角可以一键切换 **中 / EN**。

| 九宫格 | 评论区接梗 |
|---|---|
| ![九宫格](docs/screenshots/2-photo-grid.jpg) | ![评论区接梗](docs/screenshots/3-comment-meme.jpg) |
| **群聊** | **共创工坊** |
| ![群聊](docs/screenshots/4-group-chat.jpg) | ![共创](docs/screenshots/5-create.jpg) |

## 快速运行

```sh
npm ci
cp .env.example .env.local   # 可选：填入兼容 OpenAI 接口的模型密钥
npm run dev                   # 打开 http://localhost:3000
```

没有密钥也能完整体验：回复会自动切换到经过校对的**剧本演示模式**，并在界面上如实标注。

## 团队分工

| 成员 | 负责 |
|---|---|
| 开发者 1 · Hajar（整合负责人） | AI 引擎、人物与史实数据、记忆、接口、测试与最终整合 |
| 开发者 2 · AugustLoo | 整体界面与微信朋友圈风格、发现页（动态、九宫格、评论与回复、热梗）、对话页（私聊、群聊、记忆面板）、应用图标与视觉素材 |
| 开发者 3 · Maryam | 共创工坊：互动选择工坊、阿达打孔卡谜题、阿锦织造工坊 |

技术栈：Next.js（App Router）+ React + TypeScript + Tailwind CSS，一套 AI 引擎驱动六个人设；所有推理都走服务端接口，浏览器里不放密钥；记忆只保存在用户自己的浏览器里。

---

## 开发者说明 · Developer notes

History without borders. A bilingual educational social experience with Confucius, Napoleon, Du Fu, Ibn Battuta, Ada Lovelace and A-Jin, a fictional Han-era Chengdu weaver. Li Bai appears as a fictional guest in the social feed.

Discover their posts and historical context, compare perspectives in DMs and the group room, then make something in a choice workshop, Ada’s card puzzles or A-Jin’s weaving studio. Dialogue is fictional interpretation. Fact cards resolve from curated data; the model cannot supply their text. Live fictional prose can still make mistakes; a source card supports its own curated text, not every generated sentence. A source reporting an episode is distinguished from independent confirmation, and debated traditions are labelled.

### Run

Use Node.js 22.18+ and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

`.env.example` contains placeholders only. Put any real credentials in the local, Git-ignored `.env.local`; never commit them. For an authorised DashScope configuration, set `OPENAI_API_KEY`, `OPENAI_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1` and `OPENAI_MODEL=qwen-plus`. All inference stays behind `/api/chat` and `/api/studio`. Without working inference, the app labels its reviewed scripted fallback.

### Verify and launch production

```sh
npm run typecheck
npm run lint
npm test
TIMEBRIDGE_DIST_DIR=.next-publish npm run build -- --webpack
TIMEBRIDGE_DIST_DIR=.next-publish npm run start -- --port 3016 --hostname 127.0.0.1
```

`npm test` includes AI, memory, DOM/store, comment lifecycle, content, weaving and workshop suites. Provider configuration is not proof of live inference: use the source on the actual reply. Provider operations are bounded at eight seconds; the browser request and optional critique have a ten-second deadline. Reset and unmount cancel abandoned chat requests.

The default Turbopack build requires a worker port that this execution environment currently prohibits. The verified Webpack command above compiles the same Tailwind utilities using the existing loader; no build dependency was added.

Use separate worktrees for simultaneous builds. If using `TIMEBRIDGE_DIST_DIR`, set it consistently for **both** build and start so one task does not replace another server's assets.

### Competition integration — 28 November 2026

- Includes Dev 1 `e63ef14`, Dev 2 `ce7c641`, Maryam `a173788`, P0 reliability `9ce702c` and the reviewed content/group correction `4581124`.
- Six bilingual scenarios, eighteen supplied humorous interactions, twelve new social posts, ten discoveries, 71 source-registry entries and six voice prompts. Exact offered persona starters and sequential scenario turns use prepared scripts with a truthful mode label; new questions can use live inference. The actual registry exceeds the advertised 60 entries. A specific Ada/A-Jin fallback also explains external cards versus instructions in computer memory.
- Thirty persona posts and nine explicitly fictional moments, including photo grids and comic posts; guest Li Bai has no invented seventh DM persona. User comments receive bounded, validated replies with live/scripted provenance, and interrupted loading does not survive reload.
- Four choice workshops: Confucius's dilemma, Napoleon's decisions, Du Fu's four-line pastiche and Ibn Battuta's imagined route. Du Fu’s assembled poem can be revised and compared with its starting pastiche. Each ending offers reflection and a conversation about the selected choices. A separate optional writing commission shows its own brief before an empty draft. Progress and drafts survive navigation and persona switches.
- Ada’s three puzzles select an instruction card, separate thread material from instructions, then correct three wrong holes using a true pattern comparison. A-Jin interprets three fictional customer commissions, selects motif and colour, receives feedback and delivers three swatches. An optional free-weaving panel retains the adjustable deterministic loom, punch cards, lift plans and SVG/PNG export. The Han/Jacquard comparison does not assert direct historical lineage or equate a loom with a stored-program computer.
- The final gate is 131 Vitest tests plus 17 Node tests: **148 total**, with typecheck, lint, production build, secret audit and a production browser journey. Exact source/build identifiers and observations are recorded with the final release evidence.

Historical review and test scope: [content integration](docs/content-integration.md). P0 fault-injection evidence: [chat blocker verification](docs/chat-blocker-verification.json). Earlier production evidence is retained in [verification.json](docs/verification.json); it predates the final enhanced release and must not be mistaken for a measurement of the newest build.

### Three-minute demonstration

1. **0:00–0:35 — Discover:** show a cross-century post, a separate reference card and one expandable discovery. Distinguish evidence from debated tradition.
2. **0:35–1:15 — Connect:** give Ada a name, ask “Can a machine think?”, then use a follow-up. Show actual live/scripted provenance and memory.
3. **1:15–1:45 — Group:** invite Ada and A-Jin to compare a loom with a computer. Show distinct speaker bubbles and one meaningful difference.
4. **1:45–2:15 — Choice workshop:** make two decisions with Confucius, see reactions and the resulting artefact. Toggle languages.
5. **2:15–2:55 — Weaving:** choose Ada’s matching card and correct a wrong hole; complete an A-Jin customer commission, then open optional free weaving to export a cloth.
6. **2:55–3:00 — Close:** ask the learner to explain which instruction changed the pattern.

### Stable fallback and submission

The previously verified `f209845` build is retained separately, with its existing preview on port 3011. `backup/ui-fallback` remains unchanged. The corrected enhanced production preview uses port 3016. Port 3016 retains an earlier integrated build for backup recording. Do not rebuild in the stable checkout while demonstrating it.

The team repository requires access; unauthenticated judge access is not verified. Localhost previews are local only. A clean Git archive can be supplied separately without local credentials. Submission through the organiser's portal is a separate operator action; this project does not claim to have submitted itself.

No measured learning gains, formal grading validity or broad accessibility certification are claimed. Workshop reflection-to-chat is implemented; automatic chat-to-studio draft transfer remains deferred. See [PROJECT.md](PROJECT.md) and [feature-map.md](feature-map.md) for product context.
