<!-- BEGIN:timebridge -->

# TIMEBRIDGE · 时空知己 — agent instructions

Read `PROJECT.md` first, then your own file in `tasks/`. Each task file is standalone.

## Your branch

| Developer | Branch | Owns |
| --- | --- | --- |
| Dev 1 (lead) | `feat/ai-intelligence` | `lib/**`, `app/api/**`, `public/portraits/**`, tests, integration |
| Dev 2 | `feat/social-experience` | `app/page.tsx`, `app/layout.tsx`, `components/shell/**`, `components/discover/**`, `components/connect/**` |
| Dev 3 (Maryam) | `feat/creative-studio` | `components/create/**`, `lib/weaving/**` |

Goals: `main` is the integration branch. Work on your branch, open a PR, never force-push, never rewrite a teammate's module.

## Hard rules

1. `lib/types.ts` is locked. Add only optional fields, and announce them first.
2. `app/globals.css`: tokens at the top are locked; Dev 2 may append below `/* components */`.
3. No client-side API keys. All inference goes through `app/api/chat` and `app/api/studio`.
4. Bilingual: use `t(key, lang)` / `pick(field, lang)`; never hard-code UI chrome copy.
5. History is a **fictional interpretation**: never invent sources, quotations, page numbers or URLs. Fact cards state the *kind* of basis.
6. Preserve teammates' work. No `git reset --hard` on shared branches, no `push --force`.
7. No new dependencies without asking Dev 1.
8. Verify before pushing: `npx tsc --noEmit` and a real browser pass of your screens.

## Commands

```bash
npm install
npm run dev
npx tsc --noEmit
npm run lint
npm test            # once tests are added by Dev 1
```

## Design language

Ivory paper, deep jade, antique gold, silk red, dark ink; serif display (`font-display`), restrained motion (180–260ms), gold hairlines, museum-plate portraits. No generic dashboard, no emoji, no neon.

<!-- END:timebridge -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
