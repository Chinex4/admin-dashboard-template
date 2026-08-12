import { useParams } from 'react-router-dom'
import { KeyRound, ShieldOff } from 'lucide-react'
import { DataTable } from '../components/data-table/DataTable'
import { RiskBadge } from '../components/security/RiskBadge'
import { PageHeader } from '../components/shared/PageHeader'
import { StatusBadge } from '../components/shared/StatusBadge'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import { useGetSessionsQuery, useGetUserQuery, useRevokeSessionMutation } from '../services/baseApi'
import type { Session } from '../types/domain'
import type { ColumnDef, StockFeatures } from '@tanstack/table-core'
import { useMemo, useState } from 'react'

export function UserDetailPage() {
  const { userId = '' } = useParams()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const { data: user } = useGetUserQuery(userId)
  const { data: sessions, isLoading } = useGetSessionsQuery({ userId, page, pageSize: 8, search })
  const [revokeSession] = useRevokeSessionMutation()
  const columns = useMemo<ColumnDef<StockFeatures, Session, unknown>[]>(
    () => [
      { accessorKey: 'device', header: 'Device' },
      { accessorKey: 'browser', header: 'Browser' },
      { accessorKey: 'os', header: 'Operating System' },
      { accessorKey: 'ip', header: 'IP' },
      { accessorKey: 'location', header: 'Location' },
      { accessorKey: 'started', header: 'Started', cell: ({ row }) => new Date(row.original.started).toLocaleString() },
      { accessorKey: 'lastActivity', header: 'Last Activity', cell: ({ row }) => new Date(row.original.lastActivity).toLocaleString() },
      { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge value={row.original.status} /> },
      { id: 'actions', header: 'Actions', cell: ({ row }) => <Button type="button" size="sm" onClick={() => revokeSession(row.original.id)}>Revoke</Button> },
    ],
    [revokeSession],
  )
  if (!user) return <PageHeader title="User Profile" description="Loading user record..." />
  return (
    <div className="grid gap-5">
      <PageHeader
        title={`${user.firstName} ${user.lastName}`}
        description={`${user.jobTitle} · ${user.department} · ${user.organization}`}
        actions={<><Button type="button"><KeyRound className="h-4 w-4" />Reset Password</Button><Button type="button" variant="danger"><ShieldOff className="h-4 w-4" />Suspend</Button></>}
      />
      <section className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <Card className="p-4">
          <div className="grid place-items-center gap-3 text-center">
            <span className="grid h-20 w-20 place-items-center rounded bg-slate-200 text-2xl font-bold dark:bg-slate-800">{user.avatar}</span>
            <StatusBadge value={user.status} />
            <RiskBadge value={user.risk} />
          </div>
          <dl className="mt-5 grid gap-3 text-sm">
            {[
              ['Email', user.email],
              ['Role', user.role],
              ['Manager', user.manager],
              ['Authentication', user.authMethod],
              ['MFA', user.mfa ? 'Required' : 'Not required'],
              ['Created', new Date(user.createdAt).toLocaleDateString()],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                <dt className="text-slate-500">{label}</dt>
                <dd className="text-right font-medium text-slate-900 dark:text-slate-100">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <div className="grid gap-4">
          <Card className="p-4">
            <h2 className="text-sm font-semibold">Effective Permissions</h2>
            <div className="mt-3 grid gap-2 md:grid-cols-4">
              {['users.view from role', 'roles.manage direct', 'audit.view group', 'security.manage role', 'api_keys.revoke direct', 'reports.export group', 'settings.view role', 'incidents.update direct'].map((permission) => (
                <span key={permission} className="rounded border border-slate-200 px-3 py-2 text-sm dark:border-slate-800">{permission}</span>
              ))}
            </div>
          </Card>
          <DataTable data={sessions?.data ?? []} columns={columns} total={sessions?.total ?? 0} page={page} pageSize={8} search={search} isLoading={isLoading} onSearch={setSearch} onPageChange={setPage} />
        </div>
      </section>
    </div>
  )
}
