# TIMEBRIDGE · 时空知己

History without borders. A bilingual educational social experience with Confucius, Napoleon, Du Fu, Ibn Battuta, Ada Lovelace and A-Jin, a fictional Han-era Chengdu weaver.

Discover their posts and historical context, compare perspectives in DMs and the group room, then create a text or weaving artefact. Dialogue is fictional interpretation. Fact cards are resolved from curated content, rather than written by the model.

## Run

Use Node.js 22.18+ (release verified on Node.js 26) and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

All model credentials stay in the local, Git-ignored `.env.local`. For an authorised DashScope configuration, set `OPENAI_API_KEY`, `OPENAI_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1` and `OPENAI_MODEL=qwen-plus`. Never paste credentials into client code or commit them. Without working inference, the app labels its scripted fallback.

## Verify and launch production

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run start -- --port 3011 --hostname 127.0.0.1
```

`npm test` runs both the Vitest AI/memory/persona suite and the Node weaving suite. A configured provider status alone does not prove live inference: inspect an actual POST response for `source: "live"` and its engine metadata.

The release demo runs at http://127.0.0.1:3011. Port 3011 keeps the isolated release separate from teammates' development servers.

## Release verification — 28 November 2026

- Integrated D1 `d60a03c`, D2 `61f9b80` (PR #1), and D3 `a05d83c` (PR #2), with final integration fixes.
- Typecheck, lint and the standard Turbopack production build passed.
- 78 Vitest tests and 7 weaving tests passed: 85 total.
- Real Chromium journey used genuine Qwen `qwen-plus` inference for Chinese DM, English memory recall, multi-character group discussion and creative critique. No model requests were mocked in this journey.
- Observed end-to-end times: DM 5.593 s; memory recall 4.029 s; group 4.610 s; critique 6.128 s. These are individual observations, not a latency guarantee.
- Historical context card shown from curated data; memory survived reload; UI language changed; drafts survived screen navigation; motif changes updated the cloth; Ada/A-Jin shared loom state; SVG and 1600px PNG downloaded and opened successfully.
- Discover, Connect and Create had no horizontal page overflow at 1440×900, 1280×800 and 390×844. Zero browser page errors during the full journey.
- Final group-chat polish verified with genuine Ada/A-Jin replies, separate speaker bubbles, deduplicated @mentions and mobile rendering. Hyphenated A-Jin attribution is covered by regression tests.
- A real in-flight response was discarded after conversation reset, leaving the fresh thread usable.
- Local environment permissions are 0600. The configured secret was checked against tracked files and browser bundles without displaying it.

Evidence: [live measurements](docs/verification.json), [Discover](docs/screenshots/final/discover-desktop.png), [group chat](docs/screenshots/final/group-live-desktop.png), [mobile group chat](docs/screenshots/final/group-live-mobile.png), [critique](docs/screenshots/final/studio-live-desktop.png), [loom](docs/screenshots/final/weaving-desktop.png), [mobile](docs/screenshots/final/create-390.png), [mobile loom](docs/screenshots/final/weaving-mobile-detail.png).

## Three-minute demonstration

1. **0:00–0:30 — Discover:** open a persona, show a post and its separate fact card.
2. **0:30–1:10 — Connect:** tell Du Fu your name, ask about Chengdu, then show the memory panel.
3. **1:10–1:40 — Group:** ask whether AI should complete students' group assignments; show contrasting voices and the response provenance.
4. **1:40–2:10 — Text studio:** ask Napoleon to critique three canteen rules with a stated staffing cost; show three criteria and a suggested revision.
5. **2:10–2:50 — Weaving:** select Ada, change motif and warp count, reveal punch cards/lift plan, switch to A-Jin and export the cloth.
6. **2:50–3:00 — Language and close:** toggle the UI language. Ask what connection the learner can now explain.

## Submission checklist

- [x] Three modules integrated; CreateScreen mounted.
- [x] Production build, typecheck, lint, 85 tests and live browser journey verified.
- [x] Live/scripted provenance visible; fictional dialogue and A-Jin labelled.
- [x] Both exports and mobile layouts verified; evidence captured.
- [ ] Submit the repository URL and the required competition materials through the organiser's portal.
- [ ] Keep the local production server running and rehearse the three-minute sequence.

Classroom learning gains and formal grading validity have not been established. The broad accessibility audit remains in progress, and the optional studio-to-chat handoff is not implemented. Han weaving and Jacquard cards are compared as teaching models; a direct historical lineage is not asserted.

See [PROJECT.md](PROJECT.md) for the product design and [feature-map.md](feature-map.md) for detailed feature status.
