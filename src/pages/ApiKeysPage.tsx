import { useMemo, useState } from 'react'
import type { ColumnDef, StockFeatures } from '@tanstack/table-core'
import { Plus } from 'lucide-react'
import { DataTable } from '../components/data-table/DataTable'
import { PageHeader } from '../components/shared/PageHeader'
import { StatusBadge } from '../components/shared/StatusBadge'
import { Button } from '../components/ui/button'
import { Dialog } from '../components/ui/dialog'
import { Input } from '../components/ui/input'
import { useCreateApiKeyMutation, useGetApiKeysQuery, useRevokeApiKeyMutation } from '../services/baseApi'
import type { ApiKey } from '../types/domain'

export function ApiKeysPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [secret, setSecret] = useState('')
  const { data, isLoading } = useGetApiKeysQuery({ page, pageSize: 10, search })
  const [createApiKey] = useCreateApiKeyMutation()
  const [revokeApiKey] = useRevokeApiKeyMutation()
  const columns = useMemo<ColumnDef<StockFeatures, ApiKey, unknown>[]>(() => [
    { accessorKey: 'name', header: 'Key Name' },
    { accessorKey: 'prefix', header: 'Prefix' },
    { accessorKey: 'owner', header: 'Owner' },
    { accessorKey: 'scope', header: 'Scope' },
    { accessorKey: 'created', header: 'Created', cell: ({ row }) => new Date(row.original.created).toLocaleDateString() },
    { accessorKey: 'lastUsed', header: 'Last Used' },
    { accessorKey: 'expiration', header: 'Expiration', cell: ({ row }) => new Date(row.original.expiration).toLocaleDateString() },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge value={row.original.status} /> },
    { id: 'actions', header: 'Actions', cell: ({ row }) => <Button type="button" size="sm" variant="danger" onClick={() => revokeApiKey(row.original.id)}>Revoke</Button> },
  ], [revokeApiKey])
  return (
    <div className="grid gap-5">
      <PageHeader title="API Key Management" description="Create, rotate, and revoke administrative API credentials without exposing stored secrets." actions={<Button type="button" variant="primary" onClick={() => setOpen(true)}><Plus className="h-4 w-4" />Create Key</Button>} />
      <DataTable data={data?.data ?? []} columns={columns} total={data?.total ?? 0} page={page} pageSize={10} search={search} isLoading={isLoading} onSearch={setSearch} onPageChange={setPage} />
      <Dialog open={open} title="Create API Key" description="The generated secret is displayed once and is never stored in full." onClose={() => setOpen(false)}>
        <div className="grid gap-3">
          <Input label="Key Name" defaultValue="Evidence Export Worker" />
          <Input label="Owner" defaultValue="security@aegiscontrol.com" />
          <Input label="Scope" defaultValue="read:audit read:compliance" />
          <Button type="button" variant="primary" onClick={async () => { const result = await createApiKey({ name: 'Evidence Export Worker', owner: 'security@aegiscontrol.com', scope: 'read:audit read:compliance' }).unwrap(); setSecret(result.secret) }}>Generate Key</Button>
          {secret && <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">Copy now. This secret cannot be viewed again: <code className="font-mono">{secret}</code></div>}
        </div>
      </Dialog>
    </div>
  )
}
