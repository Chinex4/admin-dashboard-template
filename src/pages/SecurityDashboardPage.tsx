import { EnterpriseChart } from '../components/charts/EnterpriseChart'
import { MetricCard } from '../components/charts/MetricCard'
import { RiskBadge } from '../components/security/RiskBadge'
import { PageHeader } from '../components/shared/PageHeader'
import { Card } from '../components/ui/card'
import { securityEvents } from '../mock/data'

export function SecurityDashboardPage() {
  const trend = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((name, index) => ({ name, events: 28 + index * 7, critical: index % 2 ? 3 : 1, value: 40 + index * 4 }))
  const severity = ['Informational', 'Low', 'Medium', 'High', 'Critical'].map((name, index) => ({ name, value: [9, 12, 10, 8, 5][index] }))
  return (
    <div className="grid gap-5">
      <PageHeader title="Security Operations Dashboard" description="Dedicated monitoring for security events, suspicious authentication, privileged sessions, and threat-source telemetry." />
      <section className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
        {[
          ['Security Events', '44'],
          ['Critical Alerts', '5'],
          ['Suspicious Logins', '17'],
          ['Blocked Attempts', '426'],
          ['MFA Coverage', '91.4%'],
          ['Privileged Sessions', '23'],
        ].map(([label, value]) => <MetricCard key={label} label={label} value={value} trend="Live control-plane signal" context="Compared against rolling baseline" data={trend} />)}
      </section>
      <section className="grid gap-4 xl:grid-cols-2">
        <EnterpriseChart title="Security Events Over Time" type="line" data={trend} dataKey="events" />
        <EnterpriseChart title="Events by Severity" type="pie" data={severity} dataKey="value" />
      </section>
      <Card className="p-4">
        <h2 className="text-sm font-semibold">Recent Alerts</h2>
        <div className="mt-3 grid gap-2">
          {securityEvents.slice(0, 8).map((event) => (
            <div key={event.id} className="flex flex-col gap-2 rounded-md border border-slate-200 p-3 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
              <div><p className="font-medium">{event.event}</p><p className="text-sm text-slate-500">{event.user} · {event.ip} · {event.location}</p></div>
              <RiskBadge value={event.severity} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
