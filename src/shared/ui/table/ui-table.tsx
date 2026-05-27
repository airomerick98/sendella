import type { ReactNode } from 'react'

interface Column<T> {
  key: keyof T | string
  title: string
  render?: (row: T) => ReactNode
  className?: string
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  emptyMessage?: string
  loading?: boolean
}

export const DataTable = <T,>({
  data,
  columns,
  emptyMessage = 'No hay registros',
  loading = false,
}: DataTableProps<T>) => {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          {/* Header */}
          <thead className="border-b bg-gray-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className={`
                    px-6 py-4 text-left text-sm font-semibold text-gray-600
                    ${column.className || ''}
                  `}
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {/* Loading */}
            {loading && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-10 text-center text-sm text-gray-500"
                >
                  Cargando...
                </td>
              </tr>
            )}

            {/* Empty */}
            {!loading && data.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-10 text-center text-sm text-gray-500"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}

            {/* Rows */}
            {!loading &&
              data.map((row, index) => (
                <tr
                  key={index}
                  className="border-b last:border-b-0 hover:bg-gray-50 transition"
                >
                  {columns.map((column) => (
                    <td
                      key={String(column.key)}
                      className={`
                        px-6 py-4 text-sm text-gray-700
                        ${column.className || ''}
                      `}
                    >
                      {column.render
                        ? column.render(row)
                        : String(
                            row[
                              column.key as keyof T
                            ]
                          )}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}