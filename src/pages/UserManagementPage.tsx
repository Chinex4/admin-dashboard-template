import { useMemo, useState } from 'react'
import type { ColumnDef, StockFeatures } from '@tanstack/table-core'
import { MoreHorizontal, Plus } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { DataTable } from '../components/data-table/DataTable'
import { CreateUserForm } from '../components/forms/CreateUserForm'
import { RiskBadge } from '../components/security/RiskBadge'
import { ConfirmAction } from '../components/shared/ConfirmAction'
import { PageHeader } from '../components/shared/PageHeader'
import { StatusBadge } from '../components/shared/StatusBadge'
import { Button } from '../components/ui/button'
import { Dialog } from '../components/ui/dialog'
import { Toast } from '../components/ui/toast'
import { useGetUsersQuery, useUpdateUserStatusMutation } from '../services/baseApi'
import type { User } from '../types/domain'

export function UserManagementPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState('')
  const [dangerUser, setDangerUser] = useState<User | null>(null)
  const createOpen = searchParams.get('create') === 'true'
  const { data, isError, isLoading } = useGetUsersQuery({ page, pageSize: 12, search })
  const [updateUserStatus] = useUpdateUserStatusMutation()
  const columns = useMemo<ColumnDef<StockFeatures, User, unknown>[]>(
    () => [
      { id: 'select', header: '', cell: () => <input aria-label="Select user" type="checkbox" /> },
      {
        accessorKey: 'firstName',
        header: 'User',
        cell: ({ row }) => (
          <Link to={`/users/${row.original.id}`} className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded bg-slate-200 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{row.original.avatar}</span>
            <span>
              <span className="block whitespace-nowrap font-semibold text-slate-900 dark:text-slate-100">{row.original.firstName} {row.original.lastName}</span>
              <span className="block text-xs text-slate-500">{row.original.jobTitle}</span>
            </span>
          </Link>
        ),
      },
      { accessorKey: 'id', header: 'User ID' },
      { accessorKey: 'email', header: 'Email' },
      { accessorKey: 'role', header: 'Role' },
      { accessorKey: 'department', header: 'Department' },
      { accessorKey: 'organization', header: 'Organization' },
      { accessorKey: 'authMethod', header: 'Authentication' },
      { accessorKey: 'mfa', header: 'MFA', cell: ({ row }) => <StatusBadge value={row.original.mfa ? 'Enabled' : 'Disabled'} /> },
      { accessorKey: 'status', header: 'Account Status', cell: ({ row }) => <StatusBadge value={row.original.status} /> },
      { accessorKey: 'risk', header: 'Risk Level', cell: ({ row }) => <RiskBadge value={row.original.risk} /> },
      { accessorKey: 'lastLogin', header: 'Last Login', cell: ({ row }) => new Date(row.original.lastLogin).toLocaleString() },
      { accessorKey: 'createdAt', header: 'Created', cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString() },
      {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <details className="relative">
            <summary className="focus-ring inline-flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md hover:bg-slate-100 dark:hover:bg-slate-800">
              <MoreHorizontal className="h-4 w-4" />
            </summary>
            <div className="absolute right-0 z-20 mt-2 grid w-56 rounded-md border border-slate-200 bg-white p-1 text-sm shadow-lg dark:border-slate-800 dark:bg-slate-950">
              <Link className="rounded px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-900" to={`/users/${row.original.id}`}>View Profile</Link>
              <button className="rounded px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-900" type="button">Edit User</button>
              <button className="rounded px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-900" type="button">Reset Password</button>
              <button className="rounded px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-900" type="button">Require Password Reset</button>
              <button className="rounded px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-900" type="button">Reset MFA</button>
              <button className="rounded px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-900" type="button">View Sessions</button>
              <button className="rounded px-3 py-2 text-left text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950" type="button" onClick={() => setDangerUser(row.original)}>Suspend User</button>
            </div>
          </details>
        ),
      },
    ],
    [],
  )
  return (
    <div className="grid gap-5">
      <PageHeader
        title="User Management"
        description="Advanced enterprise identity administration with bulk selection, filtering, column control, risk visibility, and governed account actions."
        actions={<Button type="button" variant="primary" onClick={() => setSearchParams({ create: 'true' })}><Plus className="h-4 w-4" />Create User</Button>}
      />
      <div className="flex flex-wrap gap-2">
        {['Role', 'Department', 'Organization', 'Account status', 'MFA status', 'Risk level', 'Authentication provider'].map((filter) => (
          <Button key={filter} type="button" size="sm">{filter}</Button>
        ))}
      </div>
      {isError && <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">Temporary user service error. Retry the query.</div>}
      <DataTable data={data?.data ?? []} columns={columns} total={data?.total ?? 0} page={page} pageSize={12} search={search} isLoading={isLoading} onSearch={setSearch} onPageChange={setPage} />
      <Dialog open={createOpen} title="Create User" description="Provision a new account with governed authentication and invitation controls." onClose={() => setSearchParams({})}>
        <CreateUserForm onCreated={(message) => { setToast(message); setSearchParams({}) }} />
      </Dialog>
      <ConfirmAction
        open={Boolean(dangerUser)}
        title="Suspend user account"
        description="This will immediately prevent the user from signing in until an administrator reactivates the account."
        confirmLabel="Suspend"
        onClose={() => setDangerUser(null)}
        onConfirm={async () => {
          if (dangerUser) {
            await updateUserStatus({ id: dangerUser.id, status: 'Suspended' }).unwrap()
            setToast(`${dangerUser.firstName} ${dangerUser.lastName} suspended.`)
            setDangerUser(null)
          }
        }}
      />
      <Toast message={toast} />
      <div className="sr-only" aria-live="polite">{toast}</div>
    </div>
  )
}
