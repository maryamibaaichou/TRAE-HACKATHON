# Developer 2 · Frontend & Social Experience — TIMEBRIDGE

**Read this file only. It is complete.** You own the application shell, Discover and Connect.
Do not wait for the AI module: build against the types and store that already exist on `main`.

- Repo: `https://github.com/maryamibaaichou/TRAE-HACKATHON`
- Branch: **`feat/social-experience`** (created from `main`)
- Owner: AugustLoo
- Integration lead: Developer 1 (`hajarmrifag`)
- Deadline: this is a 2-hour build. Aim for a demo-complete first pass, then polish.

---

## 0. Quick start

```bash
git fetch origin
git checkout feat/social-experience
git pull
npm install
npm run dev          # http://localhost:3000
npx tsc --noEmit     # must stay clean
```

If the branch is missing: `git checkout -b feat/social-experience origin/main`.

## 1. What the product is

TimeBridge is a fictional historical social network. Six personas — 孔子 Confucius, 拿破仑 Napoleon, 杜甫 Du Fu, 伊本·白图泰 Ibn Battuta, 阿达·洛芙莱斯 Ada Lovelace, and 阿锦 (a fictional Han-era Chengdu silk weaver) — post, reply and chat with a 21st-century student. Everything must feel like a **premium cultural product**, not a dashboard and not a generic chatbot.

Three screens; you build two and the frame:

- **Discover** — WeChat Moments × museum catalogue: persona strip, feed, likes, replies, fact cards.
- **Connect** — DM list with each persona + one six-person group room; chat thread; context cards; persistent memory panel.
- **Create** — built by Developer 3. Your shell must mount it via `<CreateScreen />` from `components/create/CreateScreen.tsx`.

## 2. Non-negotiable rules

1. **Do not edit** `lib/types.ts`, `lib/personas.ts`, `lib/i18n.ts`, `lib/store.tsx`, `lib/memory.ts`, `lib/ai/**`, `app/api/**`, `components/create/**`, `public/portraits/**`. Consume them.
2. `app/globals.css`: edit **only below the `/* components */` marker**. Tokens at the top are locked.
3. No new npm dependencies without asking Developer 1.
4. Bilingual: every string goes through `t(key, lang)` or `pick(bilingualField, lang)`. No hard-coded UI copy.
5. Never fabricate history. Fact cards are data; render them, do not rewrite.
6. Push to your branch. Open a PR to `main`. Never force-push.

## 3. What already exists (use it)

### Data

```ts
import { PERSONAS, PERSONA_MAP, GROUP_TITLE, GROUP_INTRO } from "@/lib/personas";
import type { Persona, PersonaPost, FactCard, ChatMessage } from "@/lib/types";
import { UI, t, pick } from "@/lib/i18n";
```

Every persona has `name/title/era/origin/bio/traits` (all `L = {zh,en}`), `accent`, `portrait` (a real generated image under `/portraits/`), `seal`, `greeting`, `starters`, `facts`, `posts`, and `track` (`"text" | "weaving"`).

### State

```tsx
"use client";
import { useApp } from "@/lib/store";

const {
  lang, setLang, screen, setScreen, ready,
  messagesFor, send, isThinking, source,
  memory, clearMemory, resetConversation,
} = useApp();
```

`send(target, text)` handles optimistic user message + `/api/chat` call + persona reply + memory extraction. `target` is a `PersonaId` or `"group"`. If the API is not ready yet, it returns a labelled scripted reply — your UI must still work.

`app/page.tsx` currently renders a placeholder. Replace it with your shell + screen switch.

## 4. Deliverables (build in this order)

### S1 — App shell (`components/shell/AppShell.tsx`, `NavRail.tsx`, `TopBar.tsx`, `Disclaimer.tsx`)

- Desktop-first, elegant. Suggested structure: fixed top bar (wordmark + tagline + language toggle), left vertical nav with three items (发现 / 对话 / 共创), main content column max-width ~1180px.
- Top-left wordmark: **时空知己** with small spaced Latin `TIMEBRIDGE` above or beside it. Use the serif display token `--font-display`.
- Language toggle: two-letter pill `中 / EN`; calls `setLang`. Must be instant, no reload.
- A restrained fictional-history disclaimer (`t("disclaimerShort", lang)`), clickable to expand `disclaimerLong` (dialog or inline sheet).
- Mobile (< 900px): nav becomes bottom tab bar; no horizontal scroll.
- Background: ivory paper with the existing grain overlay. Gold hairline separators. Generous whitespace.

### S2 — Screen switch (`app/page.tsx`)

Replace the starter landing page. It must be a client component using `useApp()` and render one of `DiscoverScreen`, `ConnectScreen`, `CreateScreen`. Keep the URL clean (no router needed). Add a soft cross-fade/slide between screens (CSS only). Mount `<Toaster />` already in layout — leave it.

### S3 — Discover (`components/discover/DiscoverScreen.tsx`)

- Header: `发现 / Discover`, one-sentence subtitle from i18n (`discoverSub`), the official track badge (`t("track")`).
- A horizontal **persona strip** (6 cards): portrait (aspect 4:5), name, era, one trait; click opens the persona sheet; a small `seal` stamp in a corner. Should feel like museum plates on a long table.
- Main feed: posts in a single centred column (~640–720px). Order: mix personas, most recent first (use `personas.flatMap(p => p.posts)` and interleave by index — no need for real dates).
- Post card: avatar + name + era + time label, body text (serif, 17–18px, line-height 1.75), optional scene caption, then a **fact card** with a gold left rule, title, body, year, `sourceNote` in small caps. Likes and replies counts with tasteful icons; clicking like increments locally (state only). Show 1–2 replies as small bubbles with avatar.
- Entry actions: "与 TA 对话" → `setScreen("connect")` + open that persona (expose `openConversation(target)` from your own UI state or via `store` if present; if not, use a simple `useState` in the page and pass down — coordinate with D1 but do not block).
- Persona detail sheet: large portrait, bio, traits as seal-like chips, fact list, starters as buttons that jump into the DM with the starter prefilled (you may call `send` directly or prefill the composer).
- Add the `fictionalTag` on the fictional weaver's card.

### S4/S5 — Cards

`PostCard.tsx`, `FactCard.tsx`, `PersonaPlate.tsx`, `PersonaSheet.tsx`.

Design notes:
- Palette: ivory `#F5EFE2`, paper `#FBF6EA`, ink `#1E1B16`, jade `#1E4A40`, gold `#B0843F`, silk `#A33A2F`.
- Portraits: `<img>` with `object-fit: cover`, inner hairline gold border, slight sepia; hover lifts 2px with a soft shadow.
- No emoji. Icons from `lucide-react` (already installed), 1.5px stroke.
- Numbers/likes: format 1284 → 1.3k.
- Animation: 180–260ms ease-out, hover + entrance only. No bouncing.

### S6/S7 — Connect (`components/connect/ConnectScreen.tsx`)

Layout: left conversation rail (280–320px) + right thread, inside a framed "letter paper" panel with gold hairline.

- Rail: group room pinned at top (`GROUP_TITLE`, `groupSub`), then six DMs with portrait, name, last message excerpt, and a dot when `isThinking`.
- Thread header: persona portrait (small), name, era/origin, `fictionalTag` for A-Jin, a "clear conversation" action calling `resetConversation`.
- Messages: user right-aligned jade bubble; persona left-aligned paper bubble. Preserve newlines (group room replies contain `Name — text` lines; render each line, bold the speaker name before the dash).
- On send: append optimistic user bubble, show `thinking` indicator (three slow gold dots), disable input.
- Every persona message may carry `contextCard` → render `FactCard` inside the thread (visually distinct from bubble), plus `followUps` as chips that send immediately when clicked.
- Composer: auto-growing textarea, Enter sends, Shift+Enter newline, send button with gold fill. Show `starters` above the composer only while the thread has ≤ 1 user message.
- Memory panel: right column on wide screens (or collapsible under thread). List `memory` notes with label + value, `memoryHint`, and `memoryClear`. Empty state copy from i18n.
- Badge showing `source`: `live` → `t("live")`, `scripted` → `t("scripted")` with a one-line `scriptedNote`. This honesty is judged.
- Group room: same thread, but header shows all six avatars overlapping; intro card uses `GROUP_INTRO`.

### S8 — Motion & responsiveness

- Desktop 1440×900 is the judging view; also verify 1280×800 and 390×844.
- Use CSS transitions only; no animation library.
- Sticky composer with safe-area padding.

## 5. Acceptance criteria

- `npm run dev` shows the product immediately at `/` — no starter landing page, no default Next.js content.
- All three screens reachable; nav state visible; language toggle switches **every** visible string (spot-check 10).
- Discover renders 6 personas and 18 posts, each with a fact card; likes and replies look alive.
- Connect renders 6 DMs + group; sending "你好" in any DM produces a reply with a fact card or follow-ups, and typing indicator appears.
- Memory panel shows a note after the user says "我叫… / 我是…大学生 / 我喜欢…".
- No horizontal scroll at 390px; no text overflow in bubbles; no console errors.
- `npx tsc --noEmit` clean; `npm run lint` clean for your files.
- No hard-coded Chinese/English strings in JSX except proper nouns/data.

## 6. Definition of done for your branch

1. All files above committed with clear messages (`feat(shell): ...`, `feat(connect): ...`).
2. `git push -u origin feat/social-experience`.
3. Open PR to `main` titled `D2: social experience (Discover + Connect + shell)`; description lists what is done, what is mocked, screenshots.
4. Message Developer 1 with the PR link and anything you could not finish.

## 7. Do not

- Do not touch `app/api/**` or `lib/ai/**`.
- Do not implement the studio (D3 owns it). If `components/create/CreateScreen.tsx` is missing, render a temporary placeholder **inside your page only** and leave a `// TODO(D3)`.
- Do not restyle shared `components/ui/*` primitives in ways that would leak into D3's studio.
- Do not invent historical claims or new fact cards.
