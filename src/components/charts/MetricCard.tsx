import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { Card } from '../ui/card'

type MetricCardProps = {
  label: string
  value: string
  trend: string
  context: string
  data: { name: string; value: number }[]
}

export function MetricCard({ context, data, label, trend, value }: MetricCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-50">{value}</p>
          <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">{trend}</p>
        </div>
        <div className="h-12 w-24">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <Area type="monotone" dataKey="value" stroke="#2563eb" fill="#bfdbfe" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{context}</p>
    </Card>
  )
}
