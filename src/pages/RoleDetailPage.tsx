import { useParams } from 'react-router-dom'
import { permissions, roles, users } from '../mock/data'
import { PageHeader } from '../components/shared/PageHeader'
import { StatusBadge } from '../components/shared/StatusBadge'
import { Card } from '../components/ui/card'
import { Switch } from '../components/ui/switch'
import { useState } from 'react'

export function RoleDetailPage() {
  const { roleId = '' } = useParams()
  const role = roles.find((item) => item.id === roleId) ?? roles[0]
  const [enabled, setEnabled] = useState(true)
  const modules = [...new Set(permissions.map((item) => item.module))]
  return (
    <div className="grid gap-5">
      <PageHeader title={role.name} description={`${role.description} · Created by Security Governance · Last modified ${new Date(role.updatedAt).toLocaleDateString()}`} />
      <section className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <Card className="p-4">
          <dl className="grid gap-3 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Role Type</dt><dd><StatusBadge value={role.type} /></dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Users Assigned</dt><dd>{role.users}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Permission Count</dt><dd>{role.permissionCount}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Created Date</dt><dd>Jan 12, 2025</dd></div>
          </dl>
          <h2 className="mt-6 text-sm font-semibold">Assigned Users</h2>
          <div className="mt-3 grid gap-2">
            {users.slice(0, 6).map((user) => <span key={user.id} className="text-sm text-slate-600 dark:text-slate-300">{user.firstName} {user.lastName}</span>)}
          </div>
        </Card>
        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 p-4 dark:border-slate-800">
            <h2 className="text-sm font-semibold">Permission Matrix</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-[760px] w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950">
                <tr>{['Permission', 'View', 'Create', 'Edit', 'Delete', 'Approve', 'Export'].map((header) => <th key={header} className="px-3 py-2">{header}</th>)}</tr>
              </thead>
              <tbody>
                {modules.map((moduleName) => (
                  <tr key={moduleName} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="px-3 py-2 font-semibold">{moduleName}</td>
                    {['View', 'Create', 'Edit', 'Delete', 'Approve', 'Export'].map((action) => <td key={action} className="px-3 py-2"><Switch label={action} checked={enabled} onCheckedChange={setEnabled} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </div>
  )
}
