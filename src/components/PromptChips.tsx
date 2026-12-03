import { motion } from 'framer-motion'

interface PromptChipsProps {
  prompts: string[]
  onSelect: (prompt: string) => void
  className?: string
}

export function PromptChips({ prompts, onSelect, className = '' }: PromptChipsProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {prompts.map((p, i) => (
        <motion.button
          key={p}
          type="button"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => onSelect(p)}
          className="rounded-full border border-line bg-panel/60 px-4 py-2 text-sm text-neutral-300 transition-colors hover:border-neutral-600 hover:bg-panel-hover hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          {p}
        </motion.button>
      ))}
    </div>
  )
}
