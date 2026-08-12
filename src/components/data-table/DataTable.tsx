import { useMemo, useState } from 'react'
import { flexRender, useTable } from '@tanstack/react-table'
import { stockFeatures, type ColumnDef, type ColumnVisibilityState, type RowData, type SortingState, type StockFeatures } from '@tanstack/table-core'
import { ChevronLeft, ChevronRight, Columns3, Search } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Skeleton } from '../ui/skeleton'

type DataTableProps<T extends RowData> = {
  data: T[]
  columns: ColumnDef<StockFeatures, T, unknown>[]
  total: number
  page: number
  pageSize: number
  search: string
  isLoading?: boolean
  onSearch: (value: string) => void
  onPageChange: (page: number) => void
}

export function DataTable<T extends RowData>({ columns, data, isLoading, onPageChange, onSearch, page, pageSize, search, total }: DataTableProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({})
  const table = useTable({
    features: stockFeatures,
    data,
    columns,
    state: { sorting, columnVisibility },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
  })
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const visibleColumns = useMemo(() => table.getAllLeafColumns(), [table])
  return (
    <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 p-3 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input aria-label="Search table" value={search} onChange={(event) => onSearch(event.target.value)} className="pl-9" placeholder="Search records..." />
        </div>
        <details className="relative">
          <summary className="focus-ring flex h-9 cursor-pointer list-none items-center gap-2 rounded-md border border-slate-300 px-3 text-sm dark:border-slate-700">
            <Columns3 className="h-4 w-4" />
            Columns
          </summary>
          <div className="absolute right-0 z-20 mt-2 grid w-56 gap-2 rounded-md border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-800 dark:bg-slate-950">
            {visibleColumns.map((column) => (
              <label key={column.id} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                <input type="checkbox" checked={column.getIsVisible()} onChange={column.getToggleVisibilityHandler()} />
                {column.id}
              </label>
            ))}
          </div>
        </details>
      </div>
      <div className="overflow-x-auto">
        {isLoading ? (
          <div className="grid gap-3 p-3">
            <Skeleton />
            <Skeleton />
            <Skeleton />
          </div>
        ) : (
          <table className="min-w-[980px] w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950 dark:text-slate-400">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="border-b border-slate-200 px-3 py-2 font-semibold dark:border-slate-800">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-950">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-3 py-2 align-middle text-slate-700 dark:text-slate-200">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-slate-200 p-3 text-sm text-slate-500 dark:border-slate-800">
        <span>
          Page {page} of {pages} · {total} records
        </span>
        <div className="flex items-center gap-2">
          <Button type="button" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <Button type="button" size="sm" disabled={page >= pages} onClick={() => onPageChange(page + 1)}>
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
