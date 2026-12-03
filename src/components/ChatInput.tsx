import { ArrowUp } from 'lucide-react'
import { useState, type FormEvent } from 'react'

interface ChatInputProps {
  onSend: (text: string) => void
  disabled?: boolean
  autoFocus?: boolean
}

export function ChatInput({ onSend, disabled, autoFocus }: ChatInputProps) {
  const [value, setValue] = useState('')
  const canSend = value.trim().length > 0 && !disabled

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!canSend) return
    onSend(value)
    setValue('')
  }

  return (
    <form
      onSubmit={submit}
      className="flex items-center gap-2 rounded-full border border-line bg-panel py-2 pr-2 pl-5 shadow-lg shadow-black/20 transition-[border-color,box-shadow] duration-300 focus-within:border-sky-400/40 focus-within:shadow-[0_0_0_1px_rgba(56,189,248,0.15),0_0_28px_-4px_rgba(139,92,246,0.35)] sm:pl-6"
    >
      <input
        aria-label="Ask a question"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Ask about my experience, projects, skills..."
        autoFocus={autoFocus}
        className="min-w-0 flex-1 bg-transparent py-2 text-base text-neutral-100 outline-none placeholder:text-muted"
      />
      <button
        type="submit"
        disabled={!canSend}
        aria-label="Send message"
        className="grid size-10 shrink-0 place-items-center rounded-full bg-neutral-100 text-canvas transition-colors hover:bg-white disabled:bg-transparent disabled:text-neutral-600"
      >
        <ArrowUp className="size-5" />
      </button>
    </form>
  )
}
