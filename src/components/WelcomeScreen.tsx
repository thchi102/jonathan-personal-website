import { motion } from 'framer-motion'
import { PROFILE } from '../data/resumeChunks.ts'
import { SUGGESTED_PROMPTS } from '../utils/chatEngine.ts'
import { ChatInput } from './ChatInput.tsx'
import { PromptChips } from './PromptChips.tsx'

export function WelcomeScreen({ onSend }: { onSend: (text: string) => void }) {
  return (
    <div className="scrollbar-thin flex flex-1 flex-col items-center justify-center overflow-y-auto px-4 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-2xl"
      >
        <h1 className="bg-linear-to-r from-sky-400 via-violet-400 to-rose-400 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent sm:text-5xl">
          Where should we start?
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-center text-muted">{PROFILE.tagline}</p>
        <div className="mt-8">
          <ChatInput onSend={onSend} autoFocus />
        </div>
        <PromptChips className="mt-5 justify-center" prompts={SUGGESTED_PROMPTS} onSelect={onSend} />
      </motion.div>
    </div>
  )
}
