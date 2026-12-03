# AGENTS.md

Guidance for AI coding agents working in this repo. Human-facing docs (features, how to customize, deployment) are in [README.md](README.md); read it first.

## What this is

A personal portfolio styled as a dark-mode AI chat (Gemini-like). It is a **static, 100% client-side** Vite + React 19 + TypeScript app. There is no backend, no API, no LLM, and no environment variables. Answers come from a deterministic matcher over resume chunks in `src/data/resumeChunks.ts`.

Keep it that way: do not add servers, API calls, analytics, or LLM SDKs unless the user explicitly asks.

## Commands

Node 23.6+ is required (`npm run check` runs a `.ts` file directly with Node's type stripping).

```bash
npm install
npm run dev       # Vite dev server, http://localhost:5173
npm run check     # engine + tokenizer self-check (node:assert, no test framework)
npm run build     # tsc -b type-check, then vite build to dist/
npm run lint      # oxlint
```

Before finishing any change, run `npm run check && npm run build && npm run lint`. All three must pass. The Vite "chunks larger than 500 kB" warning is expected; ignore it.

## Layout

- `src/data/resumeChunks.ts`: `PROFILE` and the `resumeChunks` array. Content only, no logic.
- `src/utils/chatEngine.ts`: all matching logic, response templates, and UI prompt lists (`SUGGESTED_PROMPTS`, `QUICK_NAV`, `FALLBACK_CHIPS`), plus the `ChatMessage` type.
- `src/utils/chatEngine.check.ts`: the single runnable check. Add an assertion here when you change matching behavior.
- `src/hooks/useTypewriter.ts`: streaming effect and the Markdown-safe tokenizer.
- `src/components/`: one component per file. `Markdown.tsx` is the only place Markdown is rendered and styled.
- `src/App.tsx`: owns all app state (messages, thinking timer, sidebar, modal). Components are presentational and receive callbacks.
- `src/index.css`: Tailwind v4 entry and `@theme` color tokens. There is no `tailwind.config.js`.

## Code conventions

- Match the existing style: no semicolons, single quotes, 2-space indent, trailing commas. There is no Prettier config, so follow the surrounding code.
- Import local files **with their extension** (`./Foo.tsx`, `../utils/chatEngine.ts`). `allowImportingTsExtensions` and `verbatimModuleSyntax` are on, so type-only imports must use `import type` / `type` specifiers.
- `erasableSyntaxOnly` is on: no `enum`, no `namespace`, no constructor parameter properties.
- Styling is Tailwind utility classes only. Use the theme tokens (`bg-canvas`, `bg-panel`, `bg-panel-hover`, `border-line`, `text-muted`) instead of hard-coded hex values. Tailwind v4 syntax: gradients are `bg-linear-to-r`, not `bg-gradient-to-r`.
- Icons come from `lucide-react`; animations from `framer-motion`. Prefer what is already installed over adding dependencies.
- Keep comments rare; only explain constraints the code can't show.
- Icon-only buttons need an `aria-label`.

## Chat engine rules (`src/utils/chatEngine.ts`)

`getResponse(query)` flow: normalize, find category trigger words, treat greetings, search the remaining terms, assemble with templates, else fall back. Details are in the README's "How the chat engine works".

Things that are easy to break:

- **Term search precedence is deliberate**: exact keyword tags first, then whole-word matches in title/Markdown (terms of 4+ letters), then Fuse.js fuzzy search with `score <= CONFIDENCE` (0.4). Terms under 4 letters match tags only; otherwise "go" matches "django" and "categorizes". Don't collapse this into a single Fuse call.
- `CONFIDENCE` was tuned on the placeholder data: typos score about 0.32 and unrelated words 0.45 or higher. If you change it, re-run the check and probe a few nonsense queries.
- Trigger words are removed from the term list before searching, so "Python projects" narrows the `projects` category to Python chunks. If terms match nothing inside a triggered category, the whole category is returned.
- Every query must produce a non-empty response. A miss returns the fallback message with `FALLBACK_CHIPS`; never return an empty string or throw.
- Adding a category means updating `ChunkCategory` and every `Record<ChunkCategory, ...>` (TypeScript flags those), plus `CATEGORY_ORDER` (it does not).

## Streaming rules (`src/hooks/useTypewriter.ts`)

- The `TOKEN` regex makes links, `**bold**`, `*italic*`, and `` `code` `` atomic so half-written Markdown never renders. Any Markdown construct you add to resume chunks that could render broken mid-stream needs a matching atomic alternative in the regex.
- The tokenizer must be lossless: `tokenizeMarkdown(text).join('') === text`. The check asserts this for every chunk.
- Each assistant message animates once on mount (messages are keyed by id and never remount). Don't add a separate "already animated" flag.

## Content (`src/data/resumeChunks.ts`)

- The current data is **placeholder** content for a fictional "Alex Rivera". The user will replace it; don't treat it as facts about the user.
- Chunk `markdown` starts with a `### Heading`, uses bullets, and contains no conversational filler. Intros and outros come from `TEMPLATES` in the engine.
- `chatEngine.check.ts` asserts specific placeholder ids (e.g. `proj-shipyard`, `exp-northwind`). When real content replaces them, update those assertions rather than weakening the engine.
- Keep the `>>> PASTE YOUR ... HERE` guide comments; they are intentional user-facing instructions.

## Verifying UI changes

There is no browser test suite. For visual changes, run `npm run dev` and check both desktop width and a phone width (about 390px): the sidebar is an inline collapsible rail at `md` and up, and a slide-in drawer below that. Stop any dev server you start before finishing.

## Git

- Remote: `origin` is `https://github.com/thchi102/jonathan-personal-website` (public), default branch `main`. Pushes authenticate through the `gh` CLI.
- The repo-local git author is set to the user's GitHub noreply address; don't change it or commit with another identity.
- Only commit or push when asked. Never force-push `main`.
