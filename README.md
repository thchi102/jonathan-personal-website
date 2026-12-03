# Promptfolio: AI-Style Chat Portfolio

A personal portfolio that looks and feels like a dark-mode AI chat app (inspired by Gemini), but runs **100% in the browser with no LLM or API**. Visitor questions are matched against modular Markdown chunks of a resume by a deterministic keyword + fuzzy-search engine, then stitched into a conversational reply and "streamed" in with a typewriter effect.

## Features

- Chat UI with a welcome screen, suggested prompt chips, and an input pinned to the bottom once a conversation starts.
- Collapsible sidebar (icon rail on desktop, slide-in drawer on mobile) with "New chat", quick-nav shortcuts for each resume section, and a profile badge.
- **Classic View (TL;DR)**: a scrollable traditional resume panel showing every chunk at once, for recruiters who don't want to chat.
- Simulated AI streaming: 350ms "Thinking" indicator, then a word-by-word reveal that never splits links, bold, italics, or inline code. "Skip animation" (or clicking the message) shows the full text.
- Friendly fallback with clickable follow-up chips when a question doesn't match anything.

## Tech stack

Vite, React 19, TypeScript, Tailwind CSS v4 (+ typography plugin), Framer Motion, Lucide icons, Fuse.js, react-markdown + remark-gfm. Linting with Oxlint.

## Getting started

Requires Node.js 23.6+ (the engine self-check runs TypeScript directly with Node).

```bash
npm install
npm run dev       # dev server at http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check and build static files into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run Oxlint |
| `npm run check` | Run the chat engine self-check (`src/utils/chatEngine.check.ts`) |

## Project structure

```
src/
  data/resumeChunks.ts       Your resume content (the only file most edits need)
  utils/chatEngine.ts        Query matching, response templates, prompt lists
  utils/chatEngine.check.ts  Assert-based self-check for the engine and tokenizer
  hooks/useTypewriter.ts     Streaming effect + Markdown-safe tokenizer
  components/
    Sidebar.tsx              Desktop rail / mobile drawer, quick-nav, profile badge
    WelcomeScreen.tsx        "Where should we start?" headline, input, prompt chips
    ChatWindow.tsx           Message thread with auto-scroll + pinned input
    MessageBubble.tsx        User/assistant bubbles, thinking indicator, skip button
    ChatInput.tsx            Pill-shaped input with glowing focus state
    PromptChips.tsx          Clickable prompt pills
    Markdown.tsx             Shared Markdown renderer (styled with `prose`)
    ClassicResumeModal.tsx   Classic View panel
  App.tsx                    App state: messages, thinking delay, sidebar, modal
  index.css                  Tailwind import and theme colors
```

## Making it yours

### 1. Edit your resume content

Everything the chat and Classic View display comes from [`src/data/resumeChunks.ts`](src/data/resumeChunks.ts). Look for the `>>> PASTE YOUR ... HERE` markers.

- **`PROFILE`**: your name, title, and the one-line intro shown on the welcome screen. Also update `<title>` in [`index.html`](index.html).
- **Chunks**: one object per role, project, degree, etc.:

```ts
{
  id: 'proj-myapp',               // any unique string
  category: 'projects',           // about | experience | projects | skills | education | contact
  title: 'MyApp: Short Tagline',
  keywords: ['myapp', 'python', 'fastapi', 'built', 'api'],
  priority: 1,                    // lower shows first within its category
  markdown: `### MyApp: Short Tagline
- What it does, with **bold** tech names.
- [View on GitHub](https://github.com/you/myapp)`,
},
```

Tips:
- Start each chunk's `markdown` with a `### Heading` and use bullets. Don't add conversational filler ("Here's my..."); the engine adds intros and outros.
- Put every word a visitor might type into `keywords`: tech names, synonyms, and verbs. Keep them lowercase single words. **Tags are the most reliable way to be found**, especially for short terms like `go` or `ai`, which only match tags.
- After editing, run `npm run check`. Some assertions reference the placeholder chunk ids (e.g. `proj-shipyard`, `exp-northwind`), so update or remove those lines once your own content replaces them.

### 2. Change prompts and quick-nav

In [`src/utils/chatEngine.ts`](src/utils/chatEngine.ts):
- `SUGGESTED_PROMPTS`: the 4 chips on the welcome screen.
- `QUICK_NAV`: sidebar shortcuts (label + the query they send).
- `FALLBACK_CHIPS`: chips shown when nothing matches.
- `TEMPLATES`: the intro/outro sentence wrapped around each category's answer.

### 3. Change the look

- Colors live in the `@theme` block of [`src/index.css`](src/index.css) (`canvas`, `panel`, `panel-hover`, `line`, `muted`) and are used as Tailwind classes like `bg-canvas` and `text-muted`.
- Markdown styling (headings, links, code) is in [`src/components/Markdown.tsx`](src/components/Markdown.tsx).
- Thinking delay is `THINK_MS` in [`src/App.tsx`](src/App.tsx); streaming speed is the `tickMs` default in [`src/hooks/useTypewriter.ts`](src/hooks/useTypewriter.ts).

## How the chat engine works

`getResponse(query)` in [`src/utils/chatEngine.ts`](src/utils/chatEngine.ts):

1. **Normalize**: lowercase, strip punctuation, split into words, drop stopwords ("what", "your", "tell"...).
2. **Category triggers**: words in `CATEGORY_TRIGGERS` (e.g. "projects", "stack", "email") select whole categories. Plurals are handled.
3. **Greetings**: "hi", "hello", "who are you" (with no triggers) return the `about` chunk plus suggestion chips.
4. **Specific terms**: each remaining word is searched, most precise first:
   1. exact keyword tag match,
   2. whole-word match in a chunk's title or Markdown (terms of 4+ letters),
   3. Fuse.js fuzzy match for typos, keeping results with score `<= CONFIDENCE` (0.4).

   If categories were triggered, hits are limited to those categories. "What Python projects have you done?" returns only projects tagged `python`.
5. **Assemble**: matched chunks are sorted by `CATEGORY_ORDER` then `priority`, joined, and wrapped with the category's intro/outro (or a generic one when categories are mixed).
6. **Fallback**: if nothing matched, return the friendly "deterministic portfolio assistant" message with `FALLBACK_CHIPS`.

To tune matching: add trigger words to `CATEGORY_TRIGGERS`, add stopwords to `STOPWORDS`, or adjust `CONFIDENCE` (lower = stricter). Add a line to `chatEngine.check.ts` for any query you want to guarantee, then run `npm run check`.

## Continuing development

- Add a new resume category: extend `ChunkCategory` in `resumeChunks.ts`, then add it to `CATEGORY_ORDER`, `CATEGORY_LABELS`, `CATEGORY_TRIGGERS`, and `TEMPLATES` in `chatEngine.ts` (TypeScript flags the missing `Record` entries, but not `CATEGORY_ORDER`), and optionally an icon in `NAV_ICONS` in `Sidebar.tsx`.
- Before committing: `npm run check && npm run build && npm run lint`.
- The production bundle is about 190 kB gzipped; Vite warns about chunk size, which is fine for this site.

## Deployment

`npm run build` outputs a fully static site in `dist/`. Deploy it to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages). No server or environment variables are needed. For GitHub Pages under a sub-path, set `base: '/<repo-name>/'` in [`vite.config.ts`](vite.config.ts).
