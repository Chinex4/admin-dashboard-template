import { cn } from '../../utils/cn'

type SwitchProps = {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label: string
}

export function Switch({ checked, label, onCheckedChange }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className="focus-ring flex w-full items-center justify-between gap-3 rounded-md border border-slate-300 bg-white px-3 py-2 text-left text-sm dark:border-slate-700 dark:bg-slate-950"
    >
      <span className="font-medium text-slate-800 dark:text-slate-100">{label}</span>
      <span className={cn('flex h-5 w-9 rounded-full p-0.5 transition', checked ? 'bg-blue-700 dark:bg-blue-400' : 'bg-slate-300 dark:bg-slate-700')}>
        <span className={cn('h-4 w-4 rounded-full bg-white transition dark:bg-slate-950', checked && 'translate-x-4')} />
      </span>
    </button>
  )
}
