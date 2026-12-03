import { useEffect, useMemo, useState } from 'react'

// Links, bold, italic and inline code are single tokens so they never render half-open while streaming.
const TOKEN = /(?:\[[^\]\n]*\]\([^)\n]*\)|\*\*[^*\n]+\*\*|\*[^*\n]+\*|`[^`\n]+`|[^\s[*`]+|\S)\s*|\s+/g

export const tokenizeMarkdown = (text: string) => text.match(TOKEN) ?? []

export function useTypewriter(text: string, tickMs = 12) {
  const tokens = useMemo(() => tokenizeMarkdown(text), [text])
  const [count, setCount] = useState(0)
  const done = count >= tokens.length

  useEffect(() => {
    if (done) return
    const id = setTimeout(() => setCount((c) => c + 1), tickMs)
    return () => clearTimeout(id)
  }, [count, done, tickMs])

  return {
    shown: done ? text : tokens.slice(0, count).join(''),
    done,
    skip: () => setCount(tokens.length),
  }
}
