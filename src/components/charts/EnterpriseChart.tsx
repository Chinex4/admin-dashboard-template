import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card } from '../ui/card'

type EnterpriseChartProps = {
  title: string
  type: 'line' | 'bar' | 'pie'
  data: Record<string, string | number>[]
  dataKey: string
}

export function EnterpriseChart({ data, dataKey, title, type }: EnterpriseChartProps) {
  const colors = ['#1d4ed8', '#047857', '#b45309', '#be123c', '#475569', '#7c3aed']
  return (
    <Card className="p-4">
      <h2 className="text-sm font-semibold text-slate-950 dark:text-slate-50">{title}</h2>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'line' ? (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey={dataKey} stroke="#1d4ed8" strokeWidth={2} dot={false} />
            </LineChart>
          ) : type === 'bar' ? (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey={dataKey} fill="#1d4ed8" radius={[3, 3, 0, 0]} />
            </BarChart>
          ) : (
            <PieChart>
              <Tooltip />
              <Pie data={data} dataKey={dataKey} nameKey="name" outerRadius={92}>
                {data.map((entry, index) => (
                  <Cell key={String(entry.name)} fill={colors[index % colors.length]} />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
