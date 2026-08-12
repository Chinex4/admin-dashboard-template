import { CheckCircle2 } from 'lucide-react'

type ToastProps = {
  message: string
}

export function Toast({ message }: ToastProps) {
  if (!message) return null
  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
      {message}
    </div>
  )
}
