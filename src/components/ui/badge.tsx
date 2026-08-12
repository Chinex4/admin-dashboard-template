import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type BadgeProps = {
  children: ReactNode
  tone?: 'slate' | 'green' | 'amber' | 'red' | 'blue'
}

export function Badge({ children, tone = 'slate' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold',
        tone === 'slate' && 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
        tone === 'green' && 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
        tone === 'amber' && 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
        tone === 'red' && 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300',
        tone === 'blue' && 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      )}
    >
      {children}
    </span>
  )
}
