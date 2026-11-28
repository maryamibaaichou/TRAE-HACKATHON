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
| A7 | Memory extraction / prompt injection / reset-safe threads | `lib/memory.ts`, `lib/store.tsx` | done (live browser verified) |
| A8 | Fact-card discipline + disclaimers | `lib/personas.ts`, `lib/i18n.ts` | done |
| A9 | Unit tests: engine live/fallback, memory, personas | `tests/*` | done (weaving test belongs to D3) |
| A10 | Integration, conflict resolution, submission | repo-wide | done |

## D2 — Frontend & social experience (`feat/social-experience`)

| # | Feature | Files | Status |
| --- | --- | --- | --- |
| S1 | App shell: nav rail, top bar, language toggle, disclaimer | `components/shell/*`, `app/layout.tsx` | done |
| S2 | Screen switch + transitions | `app/page.tsx` | done |
| S3 | Discover feed | `components/discover/*` | done |
| S4 | Profile sheet / persona detail | `components/discover/*` | done |
| S5 | Post card + fact card + likes/replies | `components/discover/*` | done |
| S6 | Conversation list + group entry | `components/connect/*` | done |
| S7 | Chat thread: bubbles, typing, context card, follow-ups | `components/connect/*` | done |
| S8 | Memory panel + clear | `components/connect/*` | done |
| S9 | Responsive/mobile pass, motion polish | `app/globals.css` (components layer only) | done |
| S10 | Accessibility pass (focus, labels, contrast) | `components/**` | wip |

## D3 — Creative studio (`feat/creative-studio`)

| # | Feature | Files | Status |
| --- | --- | --- | --- |
| C1 | Studio shell + persona picker + track routing | `components/create/*` | done |
| C2 | Shared choice workshop: dilemma / command / poem / travel, reaction + note + artefact | `components/create/ChoiceWorkshop.tsx`, `lib/workshops/index.ts` | done |
| C3 | Critique renderer, reused in the optional free-writing corner (`/api/studio`) | `components/create/FeedbackPanel.tsx`, `components/create/OptionalReview.tsx` | done |
| C4 | Deterministic weaving engine | `lib/weaving/index.ts` | done |
| C5 | A-Jin: three customer commissions (motif + colour, live brocade preview) | `components/create/AjinWorkshop.tsx`, `lib/workshops/ajin.ts` | done |
| C6 | Brocade swatch renderer on the shared weaving engine | `components/create/AjinWorkshop.tsx`, `lib/weaving/index.ts` | done |
| C7 | Ada: three-level punched-card puzzle (instructions, data, debugging) | `components/create/AdaWorkshop.tsx`, `lib/workshops/ada.ts` | done |
| C8 | Optional free weaving with PNG/SVG export and lift plan | `components/create/WeavingStudio.tsx`, `components/create/PunchCards.tsx` | done |
| C9 | Workshop reflection → persona chat with choices / edited poem | `components/create/ChoiceWorkshop.tsx`, `components/create/AdaWorkshop.tsx` | done; automatic chat → studio draft transfer deferred |

## Cross-cutting (coordinate in group chat before editing)

| Area | Owner | Rule |
| --- | --- | --- |
| `lib/types.ts` | D1 | Locked. Additive optional fields only, announce first. |
| `app/globals.css` tokens | D1 | D2 may edit only below the `/* components */` marker. |
| `lib/store.tsx` | D1 | D2/D3 consume the hook; do not fork state. |
| `package.json` | D1 | Ask before adding a dependency. |
