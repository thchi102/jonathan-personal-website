/// <reference types="node" />
// Run with: npm run check
import assert from 'node:assert/strict'
import { resumeChunks } from '../data/resumeChunks.ts'
import { tokenizeMarkdown } from '../hooks/useTypewriter.ts'
import { QUICK_NAV, SUGGESTED_PROMPTS, getResponse } from './chatEngine.ts'

const has = (query: string, id: string) => getResponse(query).content.includes(resumeChunks.find((c) => c.id === id)!.markdown)
const idsOf = (query: string) => resumeChunks.filter((c) => getResponse(query).content.includes(c.markdown)).map((c) => c.id)
const idsIn = (category: string) => resumeChunks.filter((c) => c.category === category).map((c) => c.id)

for (const q of ['hi', 'Hello!', 'who are you?', 'hey there']) {
  assert.deepEqual(idsOf(q), idsIn('about'), q)
  assert.ok(getResponse(q).chips?.length, `${q} has chips`)
}

assert.deepEqual(idsOf('Tell me about your projects'), idsIn('projects'))
assert.deepEqual(idsOf('What is your tech stack?'), idsIn('skills'))
assert.deepEqual(idsOf('Summarize your work experience'), idsIn('experience'))
assert.deepEqual(idsOf('How can I contact you?'), idsIn('contact'))
for (const nav of QUICK_NAV) assert.deepEqual(idsOf(nav.query), idsIn(nav.category), nav.query)
for (const p of SUGGESTED_PROMPTS) assert.ok(!getResponse(p).chips, `${p} is not a fallback`)

const python = idsOf('What Python projects have you done?')
assert.ok(python.length > 0)
for (const id of python) {
  const c = resumeChunks.find((x) => x.id === id)!
  assert.equal(c.category, 'projects', id)
  assert.ok(c.keywords.includes('python'), id)
}
assert.deepEqual(idsOf('any go projects?'), ['proj-shipyard'])
assert.ok(has('kubernets', 'skills-main'), 'typo still fuzzy-matches')
assert.deepEqual(idsOf('billing'), ['exp-northwind'], 'word only in markdown body')
assert.ok(has('rust projects', 'proj-shipyard'), 'unknown tech falls back to whole category')

for (const q of ['quantum basket weaving', 'favorite pizza topping', 'asdfgh']) {
  const r = getResponse(q)
  assert.match(r.content, /deterministic portfolio assistant/, q)
  assert.ok(r.chips?.length, `${q} has chips`)
}

for (const c of resumeChunks) assert.equal(tokenizeMarkdown(c.markdown).join(''), c.markdown, c.id)
const tokens = tokenizeMarkdown('See **bold text** and [my link](https://x.com/a b) plus `code here` and *2022 – now*.')
for (const atom of ['**bold text**', '[my link](https://x.com/a b)', '`code here`', '*2022 – now*'])
  assert.ok(tokens.some((t) => t.trim() === atom), atom)

console.log('chatEngine: all checks passed')
