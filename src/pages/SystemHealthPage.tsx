import { EnterpriseChart } from '../components/charts/EnterpriseChart'
import { PageHeader } from '../components/shared/PageHeader'
import { StatusBadge } from '../components/shared/StatusBadge'
import { Card } from '../components/ui/card'
import { useGetSystemHealthQuery } from '../services/baseApi'

export function SystemHealthPage() {
  const { data = [] } = useGetSystemHealthQuery()
  const chart = data.map((item) => ({ name: item.name.replace(' Service', ''), latency: item.latency }))
  return (
    <div className="grid gap-5">
      <PageHeader title="System Health" description="Infrastructure monitoring for API gateway, authentication, database, notifications, jobs, search, and file storage." />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data.map((service) => (
          <Card key={service.id} className="p-4">
            <div className="flex items-center justify-between gap-3"><h2 className="font-semibold">{service.name}</h2><StatusBadge value={service.status} /></div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div><dt className="text-slate-500">Uptime</dt><dd className="font-semibold">{service.uptime}</dd></div>
              <div><dt className="text-slate-500">Latency</dt><dd className="font-semibold">{service.latency}ms</dd></div>
              <div><dt className="text-slate-500">Error Rate</dt><dd className="font-semibold">{service.errorRate}%</dd></div>
              <div><dt className="text-slate-500">Requests/min</dt><dd className="font-semibold">{service.rpm}</dd></div>
              <div><dt className="text-slate-500">CPU</dt><dd className="font-semibold">{service.cpu}%</dd></div>
              <div><dt className="text-slate-500">Memory</dt><dd className="font-semibold">{service.memory}%</dd></div>
            </dl>
          </Card>
        ))}
      </section>
      <EnterpriseChart title="Service Latency" type="bar" data={chart} dataKey="latency" />
    </div>
  )
}
