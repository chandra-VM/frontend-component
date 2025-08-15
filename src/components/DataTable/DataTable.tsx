import React from 'react'
import { cn } from '@/lib/cn'

export type Accessor<T> = keyof T | ((row: T) => React.ReactNode | string | number)

export interface Column<T> {
  key: string
  header: string
  accessor: Accessor<T>
  sortable?: boolean
  width?: string
  cell?: (value: any, row: T) => React.ReactNode
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  selectable?: boolean
  onRowSelect?: (selectedRows: T[]) => void
}

type SortState<T> = { key: string; direction: 'asc' | 'desc'; accessor: Accessor<T> } | null

function getValue<T>(row: T, accessor: Accessor<T>) {
  if (typeof accessor === 'function') return accessor(row)
  const v = (row as any)[accessor]
  return v
}

export function DataTable<T>({
  data,
  columns,
  loading,
  selectable,
  onRowSelect,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<SortState<T>>(null)
  const [selected, setSelected] = React.useState<Set<number>>(new Set())

  const sorted = React.useMemo(() => {
    if (!sort) return data
    const { accessor, direction } = sort
    const copy = [...data]
    copy.sort((a, b) => {
      const va = getValue(a, accessor)
      const vb = getValue(b, accessor)
      const ra = typeof va === 'string' ? va.toString().toLowerCase() : va
      const rb = typeof vb === 'string' ? vb.toString().toLowerCase() : vb
      if (ra == null && rb == null) return 0
      if (ra == null) return -1
      if (rb == null) return 1
      if (ra < rb) return direction === 'asc' ? -1 : 1
      if (ra > rb) return direction === 'asc' ? 1 : -1
      return 0
    })
    return copy
  }, [data, sort])

  const allSelected = selectable && sorted.length > 0 && selected.size === sorted.length

  React.useEffect(() => {
    if (onRowSelect) {
      onRowSelect(Array.from(selected).map((i) => sorted[i]))
    }
    // Only fire when selection changes or data changes meaningfully
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, sorted])

  function toggleSort(col: Column<T>) {
    if (!col.sortable) return
    setSort((prev) => {
      if (!prev || prev.key !== col.key) return { key: col.key, direction: 'asc', accessor: col.accessor }
      return { key: col.key, direction: prev.direction === 'asc' ? 'desc' : 'asc', accessor: col.accessor }
    })
  }

  function toggleAll() {
    if (!selectable) return
    setSelected((prev) => {
      if (allSelected) return new Set()
      return new Set(sorted.map((_, idx) => idx))
    })
  }

  function toggleRow(idx: number) {
    if (!selectable) return
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx)
      else next.add(idx)
      return next
    })
  }

  return (
    <div className={cn('w-full overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800')}>
      <table className="table-base">
        <thead>
          <tr>
            {selectable && (
              <th className="table-th w-10">
                <input
                  type="checkbox"
                  className="checkbox"
                  aria-label={allSelected ? 'Deselect all rows' : 'Select all rows'}
                  checked={allSelected}
                  onChange={toggleAll}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn('table-th', col.width)}
                onClick={() => toggleSort(col)}
                role={col.sortable ? 'button' : undefined}
                aria-sort={
                  sort && sort.key === col.key ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'
                }
              >
                <div className={cn('flex items-center gap-1', col.sortable && 'cursor-pointer select-none')}>
                  <span>{col.header}</span>
                  {col.sortable && (
                    <span aria-hidden="true" className="text-xs">
                      {sort && sort.key === col.key ? (sort.direction === 'asc' ? '▲' : '▼') : '↕'}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            [...Array(5)].map((_, idx) => (
              <tr key={'skeleton-' + idx} className="animate-pulse">
                {selectable && (
                  <td className="table-td">
                    <div className="h-4 w-4 rounded bg-gray-200 dark:bg-gray-700" />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="table-td">
                    <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-700" />
                  </td>
                ))}
              </tr>
            ))
          ) : sorted.length === 0 ? (
            <tr>
              <td className="table-td text-center text-gray-500 dark:text-gray-400" colSpan={(selectable ? 1 : 0) + columns.length}>
                No data to display.
              </td>
            </tr>
          ) : (
            sorted.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-900">
                {selectable && (
                  <td className="table-td">
                    <input
                      type="checkbox"
                      className="checkbox"
                      aria-label={`Select row ${idx + 1}`}
                      checked={selected.has(idx)}
                      onChange={() => toggleRow(idx)}
                    />
                  </td>
                )}
                {columns.map((col) => {
                  const raw = getValue(row, col.accessor)
                  const content = col.cell ? col.cell(raw, row) : (raw as React.ReactNode)
                  return (
                    <td key={col.key} className="table-td">
                      {content}
                    </td>
                  )
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
