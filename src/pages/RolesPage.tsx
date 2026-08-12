import { Link } from 'react-router-dom'
import type { ColumnDef, StockFeatures } from '@tanstack/table-core'
import { useMemo, useState } from 'react'
import { DataTable } from '../components/data-table/DataTable'
import { PageHeader } from '../components/shared/PageHeader'
import { StatusBadge } from '../components/shared/StatusBadge'
import { Button } from '../components/ui/button'
import { useGetRolesQuery } from '../services/baseApi'
import type { Role } from '../types/domain'

export function RolesPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const { data, isLoading } = useGetRolesQuery({ page, pageSize: 10, search })
  const columns = useMemo<ColumnDef<StockFeatures, Role, unknown>[]>(() => [
    { accessorKey: 'name', header: 'Role', cell: ({ row }) => <Link className="font-semibold text-blue-700 dark:text-blue-300" to={`/roles/${row.original.id}`}>{row.original.name}</Link> },
    { accessorKey: 'description', header: 'Description' },
    { accessorKey: 'users', header: 'Number of Users' },
    { accessorKey: 'permissionCount', header: 'Permission Count' },
    { accessorKey: 'type', header: 'Type', cell: ({ row }) => <StatusBadge value={row.original.type} /> },
    { accessorKey: 'updatedAt', header: 'Last Updated', cell: ({ row }) => new Date(row.original.updatedAt).toLocaleDateString() },
    { id: 'actions', header: 'Actions', cell: ({ row }) => <Button type="button" size="sm"><Link to={`/roles/${row.original.id}`}>Open</Link></Button> },
  ], [])
  return (
    <div className="grid gap-5">
      <PageHeader title="Roles & Permissions" description="Role-based access control with system and custom roles, permission counts, assigned users, and change history." />
      <DataTable data={data?.data ?? []} columns={columns} total={data?.total ?? 0} page={page} pageSize={10} search={search} isLoading={isLoading} onSearch={setSearch} onPageChange={setPage} />
    </div>
  )
}
