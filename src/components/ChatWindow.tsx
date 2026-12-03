import { useEffect, useRef } from 'react'
import type { ChatMessage } from '../utils/chatEngine.ts'
import { ChatInput } from './ChatInput.tsx'
import { MessageBubble, ThinkingBubble } from './MessageBubble.tsx'

interface ChatWindowProps {
  messages: ChatMessage[]
  isThinking: boolean
  onSend: (text: string) => void
}

export function ChatWindow({ messages, isThinking, onSend }: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  // Follow the stream only while the reader is at the bottom; scrolling up pauses it.
  const stick = useRef(true)

  useEffect(() => {
    const el = scrollRef.current!
    const ro = new ResizeObserver(() => {
      if (stick.current) el.scrollTop = el.scrollHeight
    })
    ro.observe(contentRef.current!)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    stick.current = true
  }, [messages.length])

  const onScroll = () => {
    const el = scrollRef.current!
    stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div ref={scrollRef} onScroll={onScroll} className="scrollbar-thin flex-1 overflow-y-auto">
        <div ref={contentRef} className="mx-auto max-w-3xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} onSend={onSend} />
          ))}
          {isThinking && <ThinkingBubble />}
        </div>
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 pt-2 pb-3 sm:px-6 sm:pb-4">
        <ChatInput onSend={onSend} disabled={isThinking} autoFocus />
        <p className="mt-2 text-center text-xs text-neutral-500">
          Answers are assembled from my resume by a deterministic engine. No LLM involved.
        </p>
      </div>
    </div>
  )
}
