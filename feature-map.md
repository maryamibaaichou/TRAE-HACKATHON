# Feature map — ownership, files, status

One row per shippable feature. Update the **Status** column on your branch.

Legend: `todo` · `wip` · `done` · `needs-integration`
Owners: **D1** = AI/Content/Integration · **D2** = Frontend/Social · **D3** = Creative Studio

## Foundation (on `main`)

| # | Feature | Files | Owner | Status |
| --- | --- | --- | --- | --- |
| F1 | Shared contracts | `lib/types.ts` | D1 | done |
| F2 | Design tokens (ivory/jade/gold/silk/ink) | `app/globals.css` | D1 | done |
| F3 | Six personas, posts, facts, briefs | `lib/personas.ts` | D1 | done |
| F4 | Bilingual UI dictionary | `lib/i18n.ts` | D1 | done |
| F5 | App store + localStorage + chat client | `lib/store.tsx`, `lib/memory.ts` | D1 | done |
| F6 | Six portrait plates | `public/portraits/*` | D1 | done |
| F7 | Task files, PROJECT.md, feature map | `tasks/*`, `PROJECT.md`, `AGENTS.md` | D1 | done |

## D1 — AI intelligence (`feat/ai-intelligence`)

| # | Feature | Files | Status |
| --- | --- | --- | --- |
| A1 | Persona prompt builder (6 voices) | `lib/ai/prompt.ts` | done |
| A2 | Provider adapter + JSON repair | `lib/ai/provider.ts` | done |
| A3 | One chat engine, group mode, validation | `lib/ai/engine.ts` | done |
| A4 | Scripted fallback, labelled | `lib/ai/scripted.ts` | done |
| A5 | `POST /api/chat` + status | `app/api/chat/route.ts` | done |
| A6 | `POST /api/studio` critique | `app/api/studio/route.ts` | done |
| A7 | Memory extraction / prompt injection / reset-safe threads | `lib/memory.ts`, `lib/store.tsx` | done (browser pass pending) |
| A8 | Fact-card discipline + disclaimers | `lib/personas.ts`, `lib/i18n.ts` | done |
| A9 | Unit tests: engine live/fallback, memory, personas | `tests/*` | done (weaving test belongs to D3) |
| A10 | Integration, conflict resolution, submission | repo-wide | todo |

## D2 — Frontend & social experience (`feat/social-experience`)

| # | Feature | Files | Status |
| --- | --- | --- | --- |
| S1 | App shell: nav rail, top bar, language toggle, disclaimer | `components/shell/*`, `app/layout.tsx` | todo |
| S2 | Screen switch + transitions | `app/page.tsx` | todo |
| S3 | Discover feed | `components/discover/*` | todo |
| S4 | Profile sheet / persona detail | `components/discover/*` | todo |
| S5 | Post card + fact card + likes/replies | `components/discover/*` | todo |
| S6 | Conversation list + group entry | `components/connect/*` | todo |
| S7 | Chat thread: bubbles, typing, context card, follow-ups | `components/connect/*` | todo |
| S8 | Memory panel + clear | `components/connect/*` | todo |
| S9 | Responsive/mobile pass, motion polish | `app/globals.css` (components layer only) | todo |
| S10 | Accessibility pass (focus, labels, contrast) | `components/**` | todo |

## D3 — Creative studio (`feat/creative-studio`)

| # | Feature | Files | Status |
| --- | --- | --- | --- |
| C1 | Studio shell + persona picker + track routing | `components/create/*` | todo |
| C2 | Reusable text studio (brief, constraints, draft, submit) | `components/create/TextStudio.tsx` | todo |
| C3 | Critique renderer (score, 3 criteria, revision) | `components/create/FeedbackPanel.tsx` | todo |
| C4 | Deterministic weaving engine | `lib/weaving/index.ts` | todo |
| C5 | Weaving canvas (SVG threads, palette, motif) | `components/create/WeavingStudio.tsx` | todo |
| C6 | Punch cards + lift plan visualisation | `components/create/PunchCards.tsx` | todo |
| C7 | Ada ⇄ A-Jin framing switch | `components/create/WeavingStudio.tsx` | todo |
| C8 | Save pattern (PNG/SVG download) | `components/create/WeavingStudio.tsx` | todo |
| C9 | Studio integration with chat (optional "take it to the studio") | `components/create/*` | todo |

## Cross-cutting (coordinate in group chat before editing)

| Area | Owner | Rule |
| --- | --- | --- |
| `lib/types.ts` | D1 | Locked. Additive optional fields only, announce first. |
| `app/globals.css` tokens | D1 | D2 may edit only below the `/* components */` marker. |
| `lib/store.tsx` | D1 | D2/D3 consume the hook; do not fork state. |
| `package.json` | D1 | Ask before adding a dependency. |
