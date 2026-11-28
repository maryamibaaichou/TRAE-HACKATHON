# Developer 3 (Maryam) · Creative Studio — TIMEBRIDGE

**Read this file only. It is complete.** You own the entire Create screen: one reusable studio, two activity tracks, and the interactive weaving engine. This is the feature that wins "Innovation" — treat it as the centrepiece.

- Repo: `https://github.com/maryamibaaichou/TRAE-HACKATHON`
- Branch: **`feat/creative-studio`** (created from `main`)
- Owner: Maryam
- Integration lead: Developer 1 (`hajarmrifag`)
- Deadline: 2-hour build. Ship a working, beautiful first pass, then polish.

---

## 0. Quick start

```bash
git fetch origin
git checkout feat/creative-studio
git pull
npm install
npm run dev          # http://localhost:3000
npx tsc --noEmit
```

If missing: `git checkout -b feat/creative-studio origin/main`.

## 1. Your mission

**One studio, not six workshops.** The same shell hosts two activity types:

1. **Text studio** — Confucius, Napoleon, Du Fu, Ibn Battuta. Each has a `CreativeChallenge` (brief, prompt, constraints, starter, example). User writes a draft → `POST /api/studio` returns a critique (score, 3 criteria, coach note, revision) → render it beautifully.
2. **Weaving studio** — Ada Lovelace and 阿锦 (A-Jin, fictional Han-era Chengdu weaver). User writes one intention, sets warp/weft/motif/palette, and the deterministic engine produces a woven pattern + punch cards + lift plan. Changing persona changes the **framing**, not the engine.

The intellectual bridge: Han drawloom "花本" (pattern book) → Jacquard punched cards → binary/computation. Ada says the Analytical Engine "weaves algebraical patterns"; A-Jin says "the warp is the road, the pattern book is the words". One engine, two historical voices.

## 2. Non-negotiable rules

1. **Do not edit** `lib/types.ts`, `lib/personas.ts`, `lib/i18n.ts`, `lib/store.tsx`, `lib/memory.ts`, `lib/ai/**`, `app/api/**`, `components/shell/**`, `components/discover/**`, `components/connect/**`, `app/page.tsx`, `app/layout.tsx`.
2. `app/globals.css`: read the tokens; do not edit. Use Tailwind classes built from them (`bg-ivory`, `text-ink`, `border-gold/30`, etc. — check the `@theme` block first).
3. No new dependencies without asking D1. SVG/canvas must be hand-written.
4. Every string via `t(key, lang)` or `pick(field, lang)`. No hard-coded copy.
5. Never fabricate sources. Studio copy cites the *kind* of basis only.
6. Push to your branch; PR to `main`; never force-push.

## 3. Contracts you must implement against

```ts
import type {
  Persona, CreativeChallenge, StudioFeedback, StudioCriterion,
  WeaveParams, WeavePattern, Lang,
} from "@/lib/types";

// Studio shell receives nothing; it reads personas itself.
// Export exactly this from components/create/CreateScreen.tsx:
export function CreateScreen(): JSX.Element;   // no props

// Weaving engine, exact signature:
export function generatePattern(params: WeaveParams): WeavePattern;
```

`StudioFeedback`:
```ts
{ score: number; verdict: string; criteria: {label, score, comment}[3];
  coachNote: string; revision: string; source: "live" | "scripted"; }
```
`WeavePattern`:
```ts
{ cols, rows, cells: number[][], // 0 ground, 1 warp lift, 2 accent
  cards: string[],               // one binary string per row
  liftPlan: number[],            // heddle indices lifted, derived from cells
  inscription: { zh, en } }
```

API contract (D1 implements; you call it):
```
POST /api/studio
body: { personaId: PersonaId, lang: "zh"|"en", draft: string, note?: string }
resp: StudioFeedback
```
Show a loading state while waiting; on failure show `t("errorGeneric")` and keep the draft. If the route is not ready when you test, stub the response locally behind a `catch`, but **do not** remove the fetch.

## 4. Deliverables

### C1 — Studio shell (`components/create/CreateScreen.tsx`)

- Header: `共创 / Create`, subtitle `createSub`, track legend chips.
- Persona picker: six plates in a row (portrait, name, track label `文字工坊` / `织造工坊`). Selected state: gold inner border + raised plate. Default selection: Confucius (text). If D2 passes an initial persona, accept optional prop but keep the no-prop export working.
- On select: route to `TextStudio` (track `text`) or `WeavingStudio` (track `weaving`). Keep the selected persona in local state; do **not** reset the user's draft when switching panels accidentally (preserve per-persona draft in a `Map`).
- Layout: two columns on desktop (left: persona/brief context card; right: workspace). Single column on mobile.

### C2 — Text studio (`components/create/TextStudio.tsx`)

- Left context: `challenge.title`, `genre`, `brief`, `prompt` in a "commission letter" card with seal; constraints as a checklist; example collapsible.
- Right: textarea (`yourDraft`, placeholder `draftPlaceholder`), live word count vs limit, "采用起句" button inserts `challenge.starter`, submit `请 TA 点评`.
- Constraints are per-persona and must be visible at all times (they are part of the learning).
- Submit disabled when < 10 characters; show `reviewing` while in flight.
- Keep the draft after response so the user can revise ("再写一版").

### C3 — Feedback panel (`components/create/FeedbackPanel.tsx`)

- Large score with thin gold ring or a vertical "grade stamp"; verdict in the persona's voice.
- Exactly three criteria rows: label, score bar (gold), one sentence comment.
- `coachNote` in a highlighted ivory box; `revision` in a bordered "改写示范" block with a copy button.
- Label the source: `演示评审` when `source === "scripted"`; live otherwise. No fake "AI" badge.

### C4 — Weaving engine (`lib/weaving/index.ts`) — deterministic, pure, tested

Requirements:
- `generatePattern({intention, warp, weft, motif, palette, seed})` → `WeavePattern`.
- Clamp `warp`/`weft` to 8–24. Same params ⇒ identical output (seed-driven PRNG, e.g. mulberry32 from a hash of `intention + seed`).
- Motifs:
  - `cloud` — layered wave bands with breathing gaps.
  - `lozenge` — diagonal lattice / 菱格.
  - `bird` — mirrored paired-bird abstraction (symmetry about the vertical centre).
  - `wave` — alternating ripple rows.
  - `star` — sparse eight-point star clusters at deterministic positions.
- Accent thread (`2`) used sparingly at motif edges; never more than ~18% of cells.
- `cards`: one string per row, `"1"` where `cells[row][col] !== 0`, else `"0"`.
- `liftPlan`: heddle indices (columns) lifted in that row, deduped, ascending.
- `inscription`: a short, non-generic bilingual line derived from intention length/seed (e.g. "此锦记一句未说出口的话" / "A brocade for a sentence never spoken"). Do not claim it is historical text.
- No React/DOM imports. Pure TS so it is unit-testable in Node.

### C5 — Weaving canvas (`components/create/WeavingStudio.tsx`)

- Left: intention input (`intention`, placeholder), sliders/steppers for warp & weft (8–24), motif selector (5), palette selector (3 presets using the brand palette, plus a "silk red" preset), `weave` + `shuffle` buttons.
- Right: SVG loom view.
  - Render a proper **woven** look, not a pixel grid: each cell draws a short warp or weft segment with slight thread texture, alternating over/under, gold hairline selvedge, subtle drop shadow under the cloth. Use `pattern`/`defs` or per-thread lines; must look like silk, not a spreadsheet.
  - Keep it performant (≤ 24×24 cells; memoize).
  - Animate the "weave" action: rows appear top-to-bottom over ~800ms (CSS animation or a single rAF loop), respecting `prefers-reduced-motion`.
- Persona framing switch: for `ada` show `weavingNoteAda` + machine-line input; for `artisan` show `weavingNoteArtisan` + "这段花本给谁" note. Same engine, different labels and colour emphasis (Ada: ink/jade + binary accents; A-Jin: silk red/gold).
- "Save pattern" downloads the SVG (serialize the node, `Blob`, anchor click). No dependency.
- Explain the bridge in a refined footnote using `cardsExplainer` and `loomExplainer`.

### C6 — Punch cards (`components/create/PunchCards.tsx`)

- Render `cards` as physical card strips: ivory card, punched holes (dark circles), a header row of column numbers, hover highlights the matching column in the cloth.
- Toggle between "打孔卡片 (Ada)" and "提经顺序 (A-Jin)" views — same data, two vocabularies. This is the innovation moment; make it legible in 5 seconds.
- Show the `inscription` on a small silk label under the cloth.

### C7 — Studio ↔ chat handoff (optional, only if time)

A "把这个想法带回去问 TA" link that switches to Connect with the draft prefilled. If D2 has not exposed an API, skip — do not modify their files.

## 5. Design direction

- Ivory paper workspace; jade ink; antique gold hairlines; silk-red accents only for A-Jin / warnings.
- Serif display for titles and user drafts (`--font-display`); sans for controls.
- Cards: 1px `border-gold/25`, `rounded-sm` (not pill), inner padding 24–32px, soft shadow `0 1px 0 rgba(...)`.
- No gradients on buttons; gold fill for primary, ink outline for secondary.
- Motion: 180–240ms ease-out. Weaving reveal is the only "showy" animation.

## 6. Acceptance criteria

- Create screen lists all six personas; selecting each opens the correct track; all six have a meaningful activity (no dead persona).
- Text: writing a 2-sentence draft and submitting returns score + 3 criteria + coach note + revision (live or scripted), without layout shift; the draft survives.
- Weaving: changing motif/warp/weft visibly changes the cloth; `generatePattern` is deterministic (same input = same output); punch cards match the cloth; both Ada and A-Jin framings work; save downloads a valid SVG.
- No console errors; no horizontal scroll at 390px; `npx tsc --noEmit` clean.
- The studio never claims historical quotations; A-Jin is labelled fictional.

## 7. Definition of done

1. Commit in small messages (`feat(weaving): deterministic motif engine`, `feat(studio): text critique UI`).
2. `git push -u origin feat/creative-studio`.
3. PR to `main`: `D3: creative studio (text + weaving)` with screenshots of both tracks and the punch-card view.
4. Message Developer 1 with the PR link, plus any contract deviation.

## 8. Do not

- Do not create six separate studios, six engines, or six page routes.
- Do not touch Discover/Connect/shell files or shared libs.
- Do not add `framer-motion`, `d3`, or a UI kit.
- Do not hard-code Chinese copy in JSX for UI chrome (persona data comes from `lib/personas.ts`).
