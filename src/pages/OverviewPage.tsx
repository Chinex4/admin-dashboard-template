import { ShieldAlert } from 'lucide-react'
import { EnterpriseChart } from '../components/charts/EnterpriseChart'
import { MetricCard } from '../components/charts/MetricCard'
import { RiskBadge } from '../components/security/RiskBadge'
import { PageHeader } from '../components/shared/PageHeader'
import { Card } from '../components/ui/card'
import { userGrowth } from '../mock/data'

export function OverviewPage() {
  const spark = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((name, index) => ({ name, value: 60 + index * 8 }))
  const auth = ['Password', 'Google SSO', 'Microsoft SSO', 'Okta', 'SAML', 'Passkey'].map((name, index) => ({ name, value: [18, 22, 21, 16, 13, 10][index] }))
  const departments = ['Security', 'Identity', 'Finance', 'HR', 'Engineering'].map((name, index) => ({ name, users: [418, 612, 784, 530, 1894][index] }))
  return (
    <div className="grid gap-5">
      <PageHeader title="Administration Overview" description="Executive control surface for identity, access, compliance posture, and platform health across the active organization." />
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3">
        <MetricCard label="Total Users" value="12,482" trend="+4.8% vs previous period" context="Across four organizations" data={spark} />
        <MetricCard label="Active Users" value="11,873" trend="+3.1%" context="95.1% active rate" data={spark} />
        <MetricCard label="Administrators" value="94" trend="-2 elevated accounts" context="Privileged access reduced" data={spark} />
        <MetricCard label="Pending Access Requests" value="37" trend="+6 this week" context="14 high-risk requests" data={spark} />
        <MetricCard label="Security Alerts" value="8" trend="-11% weekly" context="2 critical alerts open" data={spark} />
        <MetricCard label="Compliance Score" value="94.2%" trend="+1.6 pts" context="SOC 2 evidence current" data={spark} />
        <MetricCard label="System Uptime" value="99.982%" trend="Within SLO" context="Auth service monitored" data={spark} />
      </section>
      <section className="grid gap-4 xl:grid-cols-2">
        <EnterpriseChart title="User Growth Over 12 Months" type="line" data={userGrowth} dataKey="users" />
        <EnterpriseChart title="Users by Department" type="bar" data={departments} dataKey="users" />
        <EnterpriseChart title="Authentication Method Distribution" type="pie" data={auth} dataKey="value" />
      </section>
      <section className="grid gap-4 xl:grid-cols-5">
        {[
          ['Failed Login Attempts', '426 this week', 'High'],
          ['Suspicious Sessions', '17', 'Critical'],
          ['Locked Accounts', '29', 'Medium'],
          ['Privileged Actions', '284', 'Medium'],
          ['MFA Adoption', '91.4%', 'Low'],
        ].map(([label, value, risk]) => (
          <Card key={label} className="p-4">
            <div className="flex items-center justify-between gap-3">
              <ShieldAlert className="h-5 w-5 text-slate-500" />
              <RiskBadge value={risk as 'Low' | 'Medium' | 'High' | 'Critical'} />
            </div>
            <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-slate-950 dark:text-slate-50">{value}</p>
          </Card>
        ))}
      </section>
    </div>
  )
}
