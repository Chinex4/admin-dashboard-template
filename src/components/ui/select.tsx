import type { SelectHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string
  options: string[]
  error?: string
}

export function Select({ className, label, options, error, id, ...props }: SelectProps) {
  const inputId = id ?? props.name
  return (
    <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor={inputId}>
      {label && <span>{label}</span>}
      <select
        id={inputId}
        className={cn(
          'focus-ring h-9 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100',
          error && 'border-red-500',
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-600 dark:text-red-400">{error}</span>}
    </label>
  )
}
