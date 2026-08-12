import { useState } from 'react'
import { PageHeader } from '../components/shared/PageHeader'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import { Input } from '../components/ui/input'
import { Select } from '../components/ui/select'
import { Switch } from '../components/ui/switch'
import { Toast } from '../components/ui/toast'

export function SettingsPage() {
  const [toast, setToast] = useState('')
  const [forceAdminMfa, setForceAdminMfa] = useState(true)
  const [requireAllMfa, setRequireAllMfa] = useState(false)
  return (
    <div className="grid gap-5">
      <PageHeader title="System Settings" description="General, security, authentication, session, password, MFA, email, API, audit, notification, and data-retention policies." />
      <section className="grid gap-4 lg:grid-cols-[240px_1fr]">
        <Card className="p-3">
          {['General', 'Security', 'Authentication', 'Session Policies', 'Password Policies', 'MFA Policies', 'Email', 'Notifications', 'API', 'Audit', 'Data Retention'].map((item) => (
            <button key={item} type="button" className="focus-ring block w-full rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">{item}</button>
          ))}
        </Card>
        <Card className="p-4">
          <h2 className="text-base font-semibold">Authentication Policy Settings</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Input label="Minimum password length" type="number" defaultValue={14} min={8} />
            <Input label="Password history" type="number" defaultValue={12} min={1} />
            <Input label="Password expiration" type="number" defaultValue={90} min={0} />
            <Input label="Account lockout threshold" type="number" defaultValue={5} min={1} />
            <Input label="Lockout duration" type="number" defaultValue={30} min={1} />
            <Input label="Session timeout" type="number" defaultValue={30} min={5} />
            <Input label="Maximum concurrent sessions" type="number" defaultValue={3} min={1} />
            <Select label="Password complexity" options={['High', 'Moderate', 'Custom']} defaultValue="High" />
            <Switch label="Force MFA for administrators" checked={forceAdminMfa} onCheckedChange={setForceAdminMfa} />
            <Switch label="Require MFA for all users" checked={requireAllMfa} onCheckedChange={setRequireAllMfa} />
          </div>
          <div className="mt-5 flex justify-end"><Button type="button" variant="primary" onClick={() => setToast('Authentication policy settings saved.')}>Save Settings</Button></div>
        </Card>
      </section>
      <Toast message={toast} />
    </div>
  )
}
