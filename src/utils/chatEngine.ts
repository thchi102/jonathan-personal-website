import Fuse from 'fuse.js'
import { PROFILE, resumeChunks, type ChunkCategory, type ResumeChunk } from '../data/resumeChunks.ts'

export interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  content: string
  chips?: string[]
}

export interface EngineResponse {
  content: string
  chips?: string[]
}

export const CATEGORY_ORDER: ChunkCategory[] = ['about', 'experience', 'projects', 'skills', 'education', 'contact']

export const CATEGORY_LABELS: Record<ChunkCategory, string> = {
  about: 'About',
  experience: 'Work Experience',
  projects: 'Featured Projects',
  skills: 'Technical Skills',
  education: 'Education & Certs',
  contact: 'Contact Info',
}

export const SUGGESTED_PROMPTS = [
  'Tell me about your projects',
  'What is your tech stack?',
  'Summarize your work experience',
  'How can I contact you?',
]

export const QUICK_NAV: { category: ChunkCategory; label: string; query: string }[] = [
  { category: 'experience', label: 'Work Experience', query: 'Show me your work experience' },
  { category: 'projects', label: 'Featured Projects', query: 'What projects have you built?' },
  { category: 'skills', label: 'Technical Skills', query: 'What are your technical skills?' },
  { category: 'education', label: 'Education & Certs', query: 'Tell me about your education and certifications' },
  { category: 'contact', label: 'Contact Info', query: 'How can I contact you?' },
]

const FALLBACK_CHIPS = ['What projects have you built?', 'What is your tech stack?', 'Summarize your work experience', 'How can I contact you?']

// Words that route a query straight to a whole category. Matched per token, with a trailing "s" stripped.
const CATEGORY_TRIGGERS: Record<ChunkCategory, string[]> = {
  about: ['bio', 'yourself', 'background', 'introduce', 'introduction'],
  experience: ['experience', 'work', 'job', 'role', 'career', 'employment', 'employer', 'company', 'companies', 'history', 'position'],
  projects: ['project', 'built', 'build', 'portfolio', 'side', 'made', 'created', 'demo'],
  skills: ['skill', 'skillset', 'stack', 'tech', 'technical', 'technology', 'technologies', 'language', 'tool', 'framework', 'expertise'],
  education: ['education', 'school', 'degree', 'university', 'college', 'cert', 'certification', 'certified', 'study', 'studied', 'graduate'],
  contact: ['contact', 'email', 'reach', 'hire', 'linkedin', 'phone', 'touch', 'connect'],
}

const STOPWORDS = new Set(
  `a an and any are as at be been by can could did do does done for from get give had has have how i i'd im ive in info is it its
  kind let like list me more most my of on or other please really see show so some summarize summary tell than that the there
  this to type use used using very want was were what whats which who will with worked working would you youve your yours all
  about main key top best featured overview quick brief detail details information thing things stuff also much many know`.split(/\s+/),
)

const GREETING = /^(hi|hello|hey|hiya|yo|sup|howdy|greetings|good (morning|afternoon|evening)|whats up)\b|\bwho are you\b|\babout (you|yourself)\b/

const TEMPLATES: Record<ChunkCategory, { intro: (topic?: string) => string; outro: string }> = {
  about: {
    intro: () => "Here's a quick introduction:",
    outro: 'Feel free to ask about my projects, experience, or tech stack!',
  },
  experience: {
    intro: (t) => (t ? `Here's where I've worked with **${t}** professionally:` : "Here's a summary of my professional experience:"),
    outro: "Want to dig into the projects I've built, or the skills behind them?",
  },
  projects: {
    intro: (t) => (t ? `Here are the projects I've built with **${t}**:` : "Here is a look at the projects I've worked on:"),
    outro: 'Ask about a specific technology (like Python or Go) to narrow these down.',
  },
  skills: {
    intro: () => "Here's the tech stack I work with day to day:",
    outro: 'Want to see these skills in action? Ask about my projects.',
  },
  education: {
    intro: () => "Here's my educational background and certifications:",
    outro: "Curious how I've applied this? Ask about my work experience.",
  },
  contact: {
    intro: () => "I'd love to hear from you! Here's how to reach me:",
    outro: 'I usually reply within a day or two.',
  },
}

const fuse = new Fuse(resumeChunks, {
  keys: [
    { name: 'keywords', weight: 0.5 },
    { name: 'title', weight: 0.3 },
    { name: 'category', weight: 0.1 },
    { name: 'markdown', weight: 0.1 },
  ],
  includeScore: true,
  ignoreLocation: true,
  threshold: 0.4,
  minMatchCharLength: 3,
})

// Fuse score: 0 = perfect, 1 = no match. Typos land around 0.3, unrelated words at 0.45+.
const CONFIDENCE = 0.4

export const normalize = (input: string) =>
  input
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const singular = (t: string) => (t.length > 3 && t.endsWith('s') ? t.slice(0, -1) : t)
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const byOrder = (a: ResumeChunk, b: ResumeChunk) =>
  CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category) || a.priority - b.priority

// Most precise first: keyword tags, then whole words in title/markdown, then Fuse for typos.
// Short terms ("go", "ai") only match tags, or they'd hit every "good" and "said".
function searchTerm(term: string): ResumeChunk[] {
  const tagged = resumeChunks.filter((c) => c.keywords.some((k) => k === term || k === singular(term)))
  if (tagged.length || term.length < 4) return tagged
  const word = new RegExp(`\\b${singular(term)}`)
  const inText = resumeChunks.filter((c) => word.test(`${c.title} ${c.markdown}`.toLowerCase()))
  if (inText.length) return inText
  return fuse
    .search(term)
    .filter((r) => (r.score ?? 1) <= CONFIDENCE)
    .map((r) => r.item)
}

function assemble(chunks: ResumeChunk[], topic?: string): string {
  const sorted = [...chunks].sort(byOrder)
  const categories = [...new Set(sorted.map((c) => c.category))]
  const body = sorted.map((c) => c.markdown.trim()).join('\n\n')

  if (categories.length === 1) {
    const t = TEMPLATES[categories[0]]
    return `${t.intro(topic)}\n\n${body}\n\n${t.outro}`
  }
  const intro = topic
    ? `Here's everything I have related to **${topic}**:`
    : `Here's an overview covering ${categories.map((c) => CATEGORY_LABELS[c].toLowerCase()).join(', ')}:`
  return `${intro}\n\n${body}\n\nWant more detail on any of these? Just ask.`
}

export function getResponse(query: string): EngineResponse {
  const text = normalize(query)
  const tokens = text.split(' ').filter(Boolean)

  const triggered = new Set<ChunkCategory>()
  const terms: string[] = []
  for (const tok of tokens) {
    const cats = CATEGORY_ORDER.filter((c) => CATEGORY_TRIGGERS[c].some((w) => w === tok || w === singular(tok)))
    if (cats.length) cats.forEach((c) => triggered.add(c))
    else if (!STOPWORDS.has(tok)) terms.push(tok)
  }

  if (!triggered.size && (GREETING.test(text) || !tokens.length)) {
    const about = resumeChunks.filter((c) => c.category === 'about')
    return {
      content: `Hi there, thanks for stopping by! I'm ${PROFILE.name.split(' ')[0]}. ${TEMPLATES.about.intro()}\n\n${about
        .map((c) => c.markdown.trim())
        .join('\n\n')}\n\n${TEMPLATES.about.outro}`,
      chips: SUGGESTED_PROMPTS,
    }
  }

  const hitTerms: string[] = []
  const hits = new Map<string, ResumeChunk>()
  for (const term of terms) {
    const found = searchTerm(term).filter((c) => !triggered.size || triggered.has(c.category))
    if (found.length) hitTerms.push(term)
    found.forEach((c) => hits.set(c.id, c))
  }

  if (hits.size) return { content: assemble([...hits.values()], hitTerms.map(capitalize).join(' & ')) }
  if (triggered.size) return { content: assemble(resumeChunks.filter((c) => triggered.has(c.category))) }

  return {
    content:
      "I'm a deterministic portfolio assistant, so I might not have details on that specific topic, but I'd love to tell you about my work! Try one of these:",
    chips: FALLBACK_CHIPS,
  }
}
