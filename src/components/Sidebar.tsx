import { AnimatePresence, motion } from 'framer-motion'
import { Briefcase, Cpu, FileText, FolderGit2, GraduationCap, Mail, Menu, SquarePen, X, type LucideIcon } from 'lucide-react'
import { PROFILE, type ChunkCategory } from '../data/resumeChunks.ts'
import { QUICK_NAV } from '../utils/chatEngine.ts'

interface SidebarProps {
  collapsed: boolean
  mobileOpen: boolean
  onToggleCollapse: () => void
  onCloseMobile: () => void
  onNewChat: () => void
  onSend: (text: string) => void
  onOpenClassic: () => void
}

const NAV_ICONS: Partial<Record<ChunkCategory, LucideIcon>> = {
  experience: Briefcase,
  projects: FolderGit2,
  skills: Cpu,
  education: GraduationCap,
  contact: Mail,
}

const initials = PROFILE.name
  .split(' ')
  .map((w) => w[0])
  .join('')
  .slice(0, 2)

const spring = { type: 'spring', stiffness: 320, damping: 34 } as const

function Row({ icon: Icon, label, collapsed, onClick }: { icon: LucideIcon; label: string; collapsed: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={collapsed ? label : undefined}
      aria-label={label}
      className="flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-sm whitespace-nowrap text-neutral-300 transition-colors hover:bg-panel-hover hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
    >
      <Icon className="size-5 shrink-0" />
      {!collapsed && <span className="truncate">{label}</span>}
    </button>
  )
}

function SidebarContent({
  collapsed,
  toggle,
  onNewChat,
  onSend,
  onOpenClassic,
}: { collapsed: boolean; toggle: { icon: LucideIcon; label: string; onClick: () => void } } & Pick<
  SidebarProps,
  'onNewChat' | 'onSend' | 'onOpenClassic'
>) {
  const ToggleIcon = toggle.icon
  return (
    <div className="flex h-full w-full flex-col p-3">
      <button
        type="button"
        onClick={toggle.onClick}
        aria-label={toggle.label}
        title={toggle.label}
        className="grid size-11 place-items-center rounded-full text-neutral-300 transition-colors hover:bg-panel-hover hover:text-white"
      >
        <ToggleIcon className="size-5" />
      </button>

      <div className="mt-4">
        <Row icon={SquarePen} label="New chat" collapsed={collapsed} onClick={onNewChat} />
      </div>

      <nav className="scrollbar-thin mt-6 flex-1 space-y-0.5 overflow-x-hidden overflow-y-auto" aria-label="Portfolio sections">
        {!collapsed && <p className="px-3 pb-2 text-xs font-medium text-muted">Recent</p>}
        {QUICK_NAV.map((n) => (
          <Row key={n.category} icon={NAV_ICONS[n.category] ?? FileText} label={n.label} collapsed={collapsed} onClick={() => onSend(n.query)} />
        ))}
      </nav>

      <div className="space-y-1 border-t border-line pt-3">
        <Row icon={FileText} label="Classic View (TL;DR)" collapsed={collapsed} onClick={onOpenClassic} />
        <div className="flex items-center gap-3 px-1.5 py-2" title={collapsed ? `${PROFILE.name} · ${PROFILE.title}` : undefined}>
          <div className="grid size-8 shrink-0 place-items-center rounded-full bg-linear-to-br from-sky-500 to-violet-600 text-xs font-semibold text-white">
            {initials}
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-neutral-100">{PROFILE.name}</p>
              <p className="truncate text-xs text-muted">{PROFILE.title}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function Sidebar({ collapsed, mobileOpen, onToggleCollapse, onCloseMobile, ...actions }: SidebarProps) {
  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 68 : 280 }}
        transition={spring}
        className="hidden shrink-0 overflow-hidden bg-panel md:flex"
      >
        <SidebarContent
          collapsed={collapsed}
          toggle={{ icon: Menu, label: collapsed ? 'Expand sidebar' : 'Collapse sidebar', onClick: onToggleCollapse }}
          {...actions}
        />
      </motion.aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 z-40 bg-black/60 md:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={spring}
              className="fixed inset-y-0 left-0 z-50 flex w-[280px] max-w-[85vw] bg-panel shadow-2xl md:hidden"
            >
              <SidebarContent collapsed={false} toggle={{ icon: X, label: 'Close menu', onClick: onCloseMobile }} {...actions} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
