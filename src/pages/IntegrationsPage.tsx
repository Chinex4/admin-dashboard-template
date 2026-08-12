import { Cloud, GitBranch, MessageSquare, Plug, Server } from 'lucide-react'
import { PageHeader } from '../components/shared/PageHeader'
import { StatusBadge } from '../components/shared/StatusBadge'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import { useGetIntegrationsQuery } from '../services/baseApi'

export function IntegrationsPage() {
  const { data = [] } = useGetIntegrationsQuery()
  const icons = [Cloud, Server, Plug, MessageSquare, GitBranch]
  return (
    <div className="grid gap-5">
      <PageHeader title="Integrations" description="Identity providers, collaboration systems, development platforms, CRM, and cloud integrations with sync state and configured account context." />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.map((integration, index) => {
          const Icon = icons[index % icons.length]
          return (
            <Card key={integration.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-slate-100 dark:bg-slate-800"><Icon className="h-5 w-5" /></span>
                <StatusBadge value={integration.status} />
              </div>
              <h2 className="mt-4 text-base font-semibold">{integration.name}</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{integration.description}</p>
              <dl className="mt-4 grid gap-2 text-sm">
                <div className="flex justify-between gap-3"><dt className="text-slate-500">Last Sync</dt><dd>{new Date(integration.lastSync).toLocaleString()}</dd></div>
                <div className="flex justify-between gap-3"><dt className="text-slate-500">Account</dt><dd>{integration.account}</dd></div>
              </dl>
              <div className="mt-4 flex gap-2"><Button type="button" size="sm">Configure</Button><Button type="button" size="sm" variant="danger">Disconnect</Button></div>
            </Card>
          )
        })}
      </section>
    </div>
  )
}
