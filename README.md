# TIMEBRIDGE · 时空知己

History without borders. A bilingual educational social experience with Confucius, Napoleon, Du Fu, Ibn Battuta, Ada Lovelace and A-Jin, a fictional Han-era Chengdu weaver. Li Bai appears as a fictional guest in the social feed.

Discover their posts and historical context, compare perspectives in DMs and the group room, then make something in a choice workshop or the shared weaving studio. Dialogue is fictional interpretation. Fact cards resolve from curated data; the model cannot supply their text. A source reporting an episode is distinguished from independent confirmation, and debated traditions are labelled.

## Run

Use Node.js 22.18+ and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

`.env.example` contains placeholders only. Put any real credentials in the local, Git-ignored `.env.local`; never commit them. For an authorised DashScope configuration, set `OPENAI_API_KEY`, `OPENAI_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1` and `OPENAI_MODEL=qwen-plus`. All inference stays behind `/api/chat` and `/api/studio`. Without working inference, the app labels its reviewed scripted fallback.

## Verify and launch production

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run start -- --port 3016 --hostname 127.0.0.1
```

`npm test` includes AI, memory, DOM/store, comment lifecycle, content, weaving and workshop suites. Provider configuration is not proof of live inference: use the source on the actual reply. Provider operations are bounded at eight seconds; the browser request and optional critique have a ten-second deadline. Reset and unmount cancel abandoned chat requests.

Use separate worktrees for simultaneous builds. If using `TIMEBRIDGE_DIST_DIR`, set it consistently for **both** build and start so one task does not replace another server's assets.

## Competition integration — 28 November 2026

- Includes Dev 1 `e63ef14`, Dev 2 `729ca3f`, Maryam `470a848`, P0 reliability `9ce702c` and the reviewed content/group correction `4581124`.
- Six bilingual scenarios, eighteen supplied humorous interactions, twelve new social posts, ten discoveries, 71 source-registry entries and six voice prompts. The actual registry exceeds the advertised 60 entries. A specific Ada/A-Jin fallback also explains external cards versus instructions in computer memory.
- Thirty persona posts and three explicitly fictional fun moments; guest Li Bai has no invented seventh DM persona. User comments receive bounded, validated replies with live/scripted provenance, and interrupted loading does not survive reload.
- Four choice workshops: Confucius's dilemma, Napoleon's decisions, Du Fu's four-line pastiche and Ibn Battuta's imagined route. Optional writing remains available. Progress and drafts survive navigation and persona switches.
- Ada's weaving objective is an 18 × 12 lozenge sample. A-Jin's commission is cloud/cinnabar. Both use one deterministic engine with punch cards, lift plans and SVG/PNG export. The Han/Jacquard comparison does not assert direct historical lineage or equate a loom with a stored-program computer.
- The final gate is 127 Vitest tests plus 10 Node tests: **137 total**, with typecheck, lint, production build, secret audit and a production browser journey. Exact source/build identifiers and observations are recorded with the final release evidence.

Historical review and test scope: [content integration](docs/content-integration.md). P0 fault-injection evidence: [chat blocker verification](docs/chat-blocker-verification.json). Earlier production evidence is retained in [verification.json](docs/verification.json); it predates the final enhanced release and must not be mistaken for a measurement of the newest build.

## Three-minute demonstration

1. **0:00–0:35 — Discover:** show a cross-century post, a separate reference card and one expandable discovery. Distinguish evidence from debated tradition.
2. **0:35–1:15 — Connect:** give Ada a name, ask “Can a machine think?”, then use a follow-up. Show actual live/scripted provenance and memory.
3. **1:15–1:45 — Group:** invite Ada and A-Jin to compare a loom with a computer. Show distinct speaker bubbles and one meaningful difference.
4. **1:45–2:15 — Choice workshop:** make two decisions with Confucius, see reactions and the resulting artefact. Toggle languages.
5. **2:15–2:55 — Weaving:** match Ada's lozenge at 18 × 12, switch to A-Jin's cloud/cinnabar commission, inspect a card and export the cloth.
6. **2:55–3:00 — Close:** ask the learner to explain which instruction changed the pattern.

## Stable fallback and submission

The previously verified `f209845` build is retained separately, with its existing preview on port 3011. `backup/ui-fallback` remains unchanged. The enhanced build uses port 3016. Do not rebuild in the stable checkout while demonstrating it.

The repository and local release package are ready for the organiser's submission workflow once the release verification is complete. Submission through the organiser's portal is a separate operator action; this project does not claim to have submitted itself.

No measured learning gains, formal grading validity or broad accessibility certification are claimed. The optional studio-to-chat handoff remains deferred. See [PROJECT.md](PROJECT.md) and [feature-map.md](feature-map.md) for product context.
