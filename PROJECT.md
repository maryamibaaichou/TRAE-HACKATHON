# TIMEBRIDGE · 时空知己

> History without borders.
> A premium, fictional historical social network where six figures across more than two millennia talk, misunderstand each other, and make things with the user.

Track: **屏幕里的故人 — Interactive AI Humanities Experience**
Team: Sichuan University TRAE Hackathon · 3 developers
Status: integrated release · production build and live browser journey verified

---

## 1. The product in one paragraph

Students do not lack historical facts; they lack **connection** between civilisations and discoveries. TimeBridge turns history into a social feed you can enter: you scroll a WeChat-style feed of Confucius, Napoleon, Du Fu, Ibn Battuta, Ada Lovelace and a fictional Han-era Chengdu weaver; you open a chat where they answer in character, misunderstand your century, and leave a curated **fact card** with a stated basis behind; and you make something with them in one reusable studio — a text challenge or an interactive weaving engine that compares Han pattern weaving with Jacquard punch cards and computation.

Every historical conversation is a **fictional interpretation**, labelled in the UI. Fact cards name their basis and never invent citations.

## 2. Why it scores

| Criterion | How TimeBridge answers it |
| --- | --- |
| Real-world relevance (40%) | Two concrete classroom problems: fragmented civilisation history, and abstract "computational thinking". The studio produces an observable learner artefact for formative classroom discussion; fact cards give teachers references to inspect. Formal grading validity and learning gains have not been established. |
| Innovation (25–30%) | The historical **group chat** (cross-century misunderstanding as pedagogy) + the **weaving ↔ binary** bridge, where Han pattern books and Ada's punch cards share one interactive engine. |
| Completeness (20%) | Three connected screens, six personas, two studio tracks, bilingual UI, persistent memory, live/scripted AI paths, mobile-safe layout. |
| Technical (10–15%) | One typed AI engine for six personas, one structured JSON request per turn, strict shared contracts, deterministic weaving engine, fallback that keeps the demo alive without keys. |

## 3. Stack (deliberate decision)

**Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4 + shadcn/ui.**

The brief asked for React + Vite. The repository already contained a working Next.js starter created by the team. Re-platforming to Vite would (a) throw away existing work, (b) lose the server route that keeps API keys off the client, and (c) cost time we do not have. Next.js is a superset of the requested React + TS foundation; we keep it and record the deviation here.

- No client-side API keys. All inference goes through `app/api/chat` and `app/api/studio`.
- Styling is custom Tailwind on TimeBridge tokens — not a stock dashboard theme.

## 4. Screens

| Screen | Route | What happens |
| --- | --- | --- |
| **Discover** | `Discover` tab | WeChat-Moments-style feed: persona profiles, posts, likes, replies, fact cards, entry to chat/studio. |
| **Connect** | `Connect` tab | DMs with each persona + a six-person group room. Context cards, follow-ups, persistent "时空记忆" (browser-local). |
| **Create** | `Create` tab | One studio shell, two tracks: **text** (Confucius, Napoleon, Du Fu, Ibn Battuta) and **weaving** (Ada, A-Jin). |

## 5. Architecture

```
app/
  layout.tsx                 app shell, fonts, metadata            [Dev 2]
  page.tsx                   screen switch (discover/connect/create) [Dev 2]
  globals.css                design tokens + base layer           [Dev 1 → Dev 2 styling]
  api/chat/route.ts          one structured inference per turn    [Dev 1]
  api/studio/route.ts        creative critique                   [Dev 1]
components/
  shell/                     nav, language toggle, disclaimer     [Dev 2]
  discover/                  feed, profile, post card, fact card   [Dev 2]
  connect/                   chat list, thread, memory, group room [Dev 2]
  create/                    studio shell, text studio, weaving UI [Dev 3]
  ui/                        shadcn primitives (existing)          [shared]
lib/
  types.ts                   LOCKED contracts                     [Dev 1]
  personas.ts                six personas, posts, facts, briefs   [Dev 1]
  i18n.ts                    UI dictionary, zh/en                 [Dev 1]
  store.tsx                  app state, persistence, sendMessage   [Dev 1]
  memory.ts                  memory extraction + prompts          [Dev 1]
  ai/                        prompt, provider, engine, scripted    [Dev 1]
  weaving/                   deterministic pattern engine           [Dev 3]
public/portraits/            six generated portrait plates        [Dev 1]
tasks/                       one standalone file per developer
```

## 6. Contracts (locked)

Everything shared lives in [lib/types.ts](lib/types.ts). Do not rename or restructure fields; add optional fields only after telling the team.

Key types: `Lang`, `L`, `Persona`, `FactCard`, `PersonaPost`, `CreativeChallenge`, `ChatRequest`, `ChatResult`, `StudioRequest`, `StudioFeedback`, `WeaveParams`, `WeavePattern`, `ChatMessage`, `MemoryNote`.

Store contract (`lib/store.tsx`, `useApp()`):

```ts
{
  lang, setLang,
  screen, setScreen,
  messagesFor(target),          // ChatMessage[]
  send(target, text),           // returns Promise<void>
  isThinking(target),           // boolean
  source,                       // "live" | "scripted" | null
  memory, clearMemory,
  resetConversation(target),
  ready                         // hydrated from localStorage
}
```

## 7. AI engine

- Six personas, **one** `runChat` / `runStudio` engine.
- One structured JSON request per conversation turn; prompt embeds persona voice + curated facts + last 14 turns + memory notes.
- Providers detected server-side in this order: `OPENAI_API_KEY` (any OpenAI-compatible base via `OPENAI_BASE_URL`), `DASHSCOPE_API_KEY`, `ANTHROPIC_API_KEY`.
- On any failure/timeout → **scripted demo fallback**, returned with `source: "scripted"` and shown in the UI as `剧本演示模式`. The fallback is reviewed content, never random filler, and never pretends to be live.
- Guardrails in the prompt: no invented citations, admit uncertainty, fictional-reconstruction identity guard.

Copy `.env.example` → `.env.local` to enable live inference. Never commit `.env.local`.

## 8. Run

```bash
npm install
npm run dev        # http://localhost:3000
npx tsc --noEmit   # type gate
npm run lint
npm test           # vitest (engine, memory, weaving)
```

## 9. Demo path (3 minutes)

1. **Discover** — scroll the feed; open Confucius' post; show a fact card and a playful comment from Napoleon.
2. **Connect** — DM Du Fu, say "I'm a student in Chengdu"; ask about the thatched cottage; show the fact card, the follow-up chips, and the memory panel recalling the detail.
3. **Group room** — ask "what do you all think about AI?"; show cross-century disagreement.
4. **Create** — Napoleon decree critique (text track), then Ada's weaving studio: type an intention, change warp/weft, show punch cards and the Han/Jacquard explanation. Both personas share one engine.
5. **Language** — toggle EN/中文 live.

## 10. Non-negotiables

- Never fabricate a source, quotation, page number or URL. Fact cards describe the *kind* of basis.
- Label fictional interpretation in Discover, Connect and Create.
- No API secret reaches the browser, a commit, or a log.
- Preserve teammates' work: no force-push, no rewriting someone else's module.
