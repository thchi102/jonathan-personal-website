import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect } from 'react'
import { PROFILE, resumeChunks } from '../data/resumeChunks.ts'
import { CATEGORY_LABELS, CATEGORY_ORDER } from '../utils/chatEngine.ts'
import { Markdown } from './Markdown.tsx'

const sections = CATEGORY_ORDER.map((category) => ({
  category,
  chunks: resumeChunks.filter((c) => c.category === category).sort((a, b) => a.priority - b.priority),
})).filter((s) => s.chunks.length)

export function ClassicResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="classic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end"
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="classic-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            className="relative flex h-full w-full max-w-3xl flex-col border-l border-line bg-canvas shadow-2xl"
          >
            <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-10">
              <div>
                <h2 id="classic-title" className="text-2xl font-semibold text-neutral-100">
                  {PROFILE.name}
                </h2>
                <p className="text-muted">{PROFILE.title}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close classic view"
                autoFocus
                className="grid size-10 shrink-0 place-items-center rounded-full text-neutral-300 transition-colors hover:bg-panel hover:text-white"
              >
                <X className="size-5" />
              </button>
            </header>
            <div className="scrollbar-thin flex-1 overflow-y-auto px-6 py-8 sm:px-10">
              {sections.map(({ category, chunks }) => (
                <section key={category} className="mb-10 last:mb-0">
                  <h3 className="mb-4 border-b border-line pb-2 text-xs font-semibold tracking-widest text-sky-400 uppercase">
                    {CATEGORY_LABELS[category]}
                  </h3>
                  <div className="space-y-6">
                    {chunks.map((c) => (
                      <Markdown key={c.id}>{c.markdown}</Markdown>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
