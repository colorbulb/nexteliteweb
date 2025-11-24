import { motion } from 'framer-motion'
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { useState } from 'react'

export default function Table({
  headers,
  rows,
  striped = true,
  hoverable = true,
  sortable = false,
  onRowClick,
  className = '',
}) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })

  const handleSort = (key) => {
    if (!sortable) return
    
    let direction = 'asc'
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
  }

  const sortedRows = sortable && sortConfig.key
    ? [...rows].sort((a, b) => {
        const aVal = a[sortConfig.key]
        const bVal = b[sortConfig.key]
        
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
        return 0
      })
    : rows

  const getSortIcon = (headerKey) => {
    if (!sortable || sortConfig.key !== headerKey) {
      return <ArrowUpDown className="h-4 w-4 opacity-0 group-hover:opacity-50" />
    }
    return sortConfig.direction === 'asc'
      ? <ArrowUp className="h-4 w-4" />
      : <ArrowDown className="h-4 w-4" />
  }

  return (
    <div className={`glass rounded-lg overflow-hidden ${className}`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-primary-500/20">
              {headers.map((header, index) => {
                const headerKey = typeof header === 'object' ? header.key : index
                const headerLabel = typeof header === 'object' ? header.label : header
                const isSortable = sortable && (typeof header === 'object' ? header.sortable !== false : true)

                return (
                  <th
                    key={index}
                    onClick={() => isSortable && handleSort(headerKey)}
                    className={`
                      px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider
                      ${isSortable ? 'cursor-pointer hover:bg-primary-500/30 transition-colors group' : ''}
                    `}
                  >
                    <div className="flex items-center space-x-2">
                      <span>{headerLabel}</span>
                      {isSortable && (
                        <span className="text-primary-400">
                          {getSortIcon(headerKey)}
                        </span>
                      )}
                    </div>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row, rowIndex) => (
              <motion.tr
                key={rowIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: rowIndex * 0.02 }}
                onClick={() => onRowClick?.(row, rowIndex)}
                className={`
                  ${striped && rowIndex % 2 === 0 ? 'bg-white/5' : 'bg-transparent'}
                  ${hoverable ? 'hover:bg-primary-500/10 transition-colors' : ''}
                  ${onRowClick ? 'cursor-pointer' : ''}
                `}
                whileHover={hoverable ? { x: 5 } : {}}
              >
                {headers.map((header, cellIndex) => {
                  const headerKey = typeof header === 'object' ? header.key : cellIndex
                  const cellData = typeof row === 'object' ? row[headerKey] : row[cellIndex]

                  return (
                    <td
                      key={cellIndex}
                      className="px-6 py-4 text-sm text-gray-300"
                    >
                      {cellData}
                    </td>
                  )
                })}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {rows.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          No data available
        </div>
      )}
    </div>
  )
}
