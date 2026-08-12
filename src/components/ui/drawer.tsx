import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { Button } from './button'

type DrawerProps = {
  open: boolean
  title: string
  children: ReactNode
  onClose: () => void
}

export function Drawer({ children, onClose, open, title }: DrawerProps) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-40 bg-slate-950/30" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <aside className="ml-auto flex h-full w-full max-w-xl flex-col border-l border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-950">
        <header className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-800">
          <h2 id="drawer-title" className="text-base font-semibold text-slate-950 dark:text-slate-50">
            {title}
          </h2>
          <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="Close drawer">
            <X className="h-4 w-4" />
          </Button>
        </header>
        <div className="flex-1 overflow-auto p-4">{children}</div>
      </aside>
    </div>
  )
}
