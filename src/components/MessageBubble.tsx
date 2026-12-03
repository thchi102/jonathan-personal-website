import { motion } from 'framer-motion'
import { ChevronsRight, Sparkles } from 'lucide-react'
import { useTypewriter } from '../hooks/useTypewriter.ts'
import type { ChatMessage } from '../utils/chatEngine.ts'
import { Markdown } from './Markdown.tsx'
import { PromptChips } from './PromptChips.tsx'

interface MessageBubbleProps {
  message: ChatMessage
  onSend: (text: string) => void
}

function Avatar({ pulsing = false }: { pulsing?: boolean }) {
  return (
    <motion.div
      animate={pulsing ? { rotate: 360 } : { rotate: 0 }}
      transition={pulsing ? { repeat: Infinity, duration: 2, ease: 'linear' } : { duration: 0.3 }}
      className="grid size-8 shrink-0 place-items-center rounded-full bg-linear-to-br from-sky-500 via-violet-500 to-rose-400"
    >
      <Sparkles className="size-4 text-white" />
    </motion.div>
  )
}

export function ThinkingBubble() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-4" aria-live="polite">
      <Avatar pulsing />
      <span className="flex items-center gap-1 text-sm text-muted">
        Thinking
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="inline-block size-1 rounded-full bg-current"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ repeat: Infinity, duration: 1, delay: i * 0.15 }}
          />
        ))}
      </span>
    </motion.div>
  )
}

function AssistantMessage({ message, onSend }: MessageBubbleProps) {
  const { shown, done, skip } = useTypewriter(message.content)

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 sm:gap-4">
      <Avatar />
      <div
        className={`min-w-0 flex-1 ${done ? '' : 'cursor-pointer'}`}
        onClick={done ? undefined : skip}
        title={done ? undefined : 'Click to reveal full response'}
      >
        <Markdown>{shown}</Markdown>
        {!done && (
          <button
            type="button"
            onClick={skip}
            className="mt-2 inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs text-muted transition-colors hover:bg-panel hover:text-neutral-200"
          >
            <ChevronsRight className="size-3.5" />
            Skip animation
          </button>
        )}
        {done && message.chips && <PromptChips className="mt-4" prompts={message.chips} onSelect={onSend} />}
      </div>
    </motion.div>
  )
}

export function MessageBubble({ message, onSend }: MessageBubbleProps) {
  if (message.role === 'assistant') return <AssistantMessage message={message} onSend={onSend} />
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
      <div className="max-w-[85%] rounded-3xl rounded-br-lg bg-panel px-5 py-3 break-words whitespace-pre-wrap text-neutral-100">
        {message.content}
      </div>
    </motion.div>
  )
}
