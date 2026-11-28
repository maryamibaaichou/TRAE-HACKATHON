# Developer 1 · AI Intelligence & Integration — TIMEBRIDGE

You own the shared AI engine, all persona content, memory, API routes, tests and final integration.

- Branch: **`feat/ai-intelligence`** (from `main`)
- Integration target: `main`

## Scope

| Area | Files |
| --- | --- |
| Contracts (locked) | `lib/types.ts` |
| Persona content, facts, posts, briefs | `lib/personas.ts` |
| Bilingual UI dictionary | `lib/i18n.ts` |
| Memory extraction + prompt strings | `lib/memory.ts`, `lib/store.tsx` |
| Prompt builder (6 voices + group + studio) | `lib/ai/prompt.ts` |
| Provider adapter, JSON repair, timeouts | `lib/ai/provider.ts` |
| Engine: validate, normalise, fallback | `lib/ai/engine.ts`, `lib/ai/scripted.ts` |
| Routes | `app/api/chat/route.ts`, `app/api/studio/route.ts` |
| Tests | `tests/engine.test.ts`, `tests/memory.test.ts`, `tests/weaving.test.ts` |
| Portraits | `public/portraits/*` |

## Definition of done

1. One structured inference request per chat turn; six personas share one engine.
2. Provider auto-detection: `OPENAI_API_KEY` → `DASHSCOPE_API_KEY` → `ANTHROPIC_API_KEY`; keys server-only.
3. Any failure → labelled scripted fallback (`source: "scripted"`), never a blank screen, never fake success.
4. Prompt guardrails: no fabricated citations, uncertainty admitted, identity guard, fictional label, bilingual output.
5. Memory persists per browser, injected into prompts, clearable, visible in Connect.
6. Group mode returns 2–3 speakers with disagreement and one educational beat.
7. `npx tsc --noEmit`, `npm run lint`, `npm test` clean.
8. Integration: merge D2 and D3 PRs, resolve conflicts, verify full journey in a browser, write submission notes.

## Fallback policy

Scripted responses are curated, intent-matched, persona-specific, always include a fact card or follow-ups, and are visibly labelled in the UI. They are a demo aid, not a claim of live AI.
