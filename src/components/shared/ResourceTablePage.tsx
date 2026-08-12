import { useMemo, useState } from 'react'
import type { CellContext, ColumnDef, RowData, StockFeatures } from '@tanstack/table-core'
import { Eye } from 'lucide-react'
import type { PaginatedResponse, QueryParams } from '../../types/domain'
import { DataTable } from '../data-table/DataTable'
import { Button } from '../ui/button'
import { Drawer } from '../ui/drawer'
import { PageHeader } from './PageHeader'
import { StatusBadge } from './StatusBadge'

type RowRecord = RowData & { id: string }

type ResourceTablePageProps<T extends RowRecord> = {
  title: string
  description: string
  useQuery: (params: QueryParams) => { data?: PaginatedResponse<T>; isLoading: boolean; isError: boolean }
  columns: { key: keyof T; label: string; badge?: boolean }[]
}

export function ResourceTablePage<T extends RowRecord>({ columns, description, title, useQuery }: ResourceTablePageProps<T>) {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<T | null>(null)
  const { data, isError, isLoading } = useQuery({ page, pageSize: 12, search })
  const tableColumns = useMemo<ColumnDef<StockFeatures, T, unknown>[]>(
    () => [
      ...columns.map((column) => ({
        accessorKey: String(column.key),
        header: column.label,
        cell: ({ row }: CellContext<StockFeatures, T, unknown>) => {
          const value = String((row.original as Record<string, unknown>)[String(column.key)] ?? '')
          return column.badge ? <StatusBadge value={value} /> : <span className="whitespace-nowrap">{value}</span>
        },
      })),
      {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }: CellContext<StockFeatures, T, unknown>) => (
          <Button type="button" size="sm" onClick={() => setSelected(row.original)}>
            <Eye className="h-4 w-4" />
            Details
          </Button>
        ),
      },
    ],
    [columns],
  )
  return (
    <div className="grid gap-5">
      <PageHeader title={title} description={description} />
      {isError && <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">The mock API returned a temporary error. Retry by changing filters or reloading.</div>}
      <DataTable data={data?.data ?? []} columns={tableColumns} total={data?.total ?? 0} page={page} pageSize={12} search={search} isLoading={isLoading} onSearch={setSearch} onPageChange={setPage} />
      <Drawer open={Boolean(selected)} title={selected?.id ?? 'Record details'} onClose={() => setSelected(null)}>
        <pre className="overflow-auto rounded-md bg-slate-950 p-4 text-xs text-slate-100">{JSON.stringify(selected, null, 2)}</pre>
      </Drawer>
    </div>
  )
}
