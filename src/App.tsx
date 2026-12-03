import { FileText, Menu } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { ChatWindow } from './components/ChatWindow.tsx'
import { ClassicResumeModal } from './components/ClassicResumeModal.tsx'
import { Sidebar } from './components/Sidebar.tsx'
import { WelcomeScreen } from './components/WelcomeScreen.tsx'
import { PROFILE } from './data/resumeChunks.ts'
import { getResponse, type ChatMessage } from './utils/chatEngine.ts'

const THINK_MS = 350
let nextId = 0

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isThinking, setThinking] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [classicOpen, setClassicOpen] = useState(false)
  const timer = useRef<number>(undefined)

  const send = (text: string) => {
    const query = text.trim()
    setMobileOpen(false)
    if (!query || isThinking) return
    setMessages((m) => [...m, { id: nextId++, role: 'user', content: query }])
    setThinking(true)
    timer.current = window.setTimeout(() => {
      setMessages((m) => [...m, { id: nextId++, role: 'assistant', ...getResponse(query) }])
      setThinking(false)
    }, THINK_MS)
  }

  const newChat = () => {
    clearTimeout(timer.current)
    setMessages([])
    setThinking(false)
    setMobileOpen(false)
  }

  const openClassic = () => {
    setClassicOpen(true)
    setMobileOpen(false)
  }
  const closeClassic = useCallback(() => setClassicOpen(false), [])

  return (
    <div className="flex h-dvh overflow-hidden bg-canvas">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        onCloseMobile={() => setMobileOpen(false)}
        onNewChat={newChat}
        onSend={send}
        onOpenClassic={openClassic}
      />

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-2 px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="grid size-10 place-items-center rounded-full text-neutral-300 hover:bg-panel md:hidden"
            >
              <Menu className="size-5" />
            </button>
            <button type="button" onClick={newChat} className="truncate rounded-lg px-2 py-1 text-lg text-neutral-100 hover:bg-panel">
              {PROFILE.name} <span className="text-sm text-muted">Portfolio</span>
            </button>
          </div>
          <button
            type="button"
            onClick={openClassic}
            className="flex shrink-0 items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-neutral-300 transition-colors hover:bg-panel hover:text-white"
          >
            <FileText className="size-4" />
            <span className="hidden sm:inline">Classic View</span>
            <span className="sm:hidden">TL;DR</span>
          </button>
        </header>

        {messages.length === 0 ? (
          <WelcomeScreen onSend={send} />
        ) : (
          <ChatWindow messages={messages} isThinking={isThinking} onSend={send} />
        )}
      </main>

      <ClassicResumeModal open={classicOpen} onClose={closeClassic} />
    </div>
  )
}
