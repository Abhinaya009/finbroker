import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

/**
 * DataTable Component
 * Reusable table for displaying tabular data with sorting
 * 
 * @component
 * @example
 * <DataTable
 *   columns={[
 *     { key: 'name', label: 'Name', sortable: true },
 *     { key: 'status', label: 'Status', render: (val) => <Badge>{val}</Badge> }
 *   ]}
 *   data={[{ name: 'John', status: 'active' }]}
 * />
 */
const DataTable = ({ columns, data, maxRows = 10 }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [displayCount, setDisplayCount] = useState(maxRows);

  const handleSort = (columnKey) => {
    setSortConfig(prevConfig => ({
      key: columnKey,
      direction: prevConfig.key === columnKey && prevConfig.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const sortedData = React.useMemo(() => {
    if (!sortConfig.key) return data;
    
    const sorted = [...data].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      
      if (typeof aVal === 'number') {
        return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      return sortConfig.direction === 'asc' 
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
    
    return sorted;
  }, [data, sortConfig]);

  const displayedData = sortedData.slice(0, displayCount);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            {columns.map(column => (
              <th
                key={column.key}
                className="px-6 py-4 text-left text-xs font-black text-slate-600 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
                onClick={() => column.sortable && handleSort(column.key)}
              >
                <div className="flex items-center gap-2">
                  {column.label}
                  {column.sortable && sortConfig.key === column.key && (
                    sortConfig.direction === 'asc' ? 
                      <ChevronUp size={16} /> : 
                      <ChevronDown size={16} />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {displayedData.map((row, rowIdx) => (
            <tr 
              key={rowIdx}
              className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
            >
              {columns.map(column => (
                <td key={column.key} className="px-6 py-4">
                  {column.render ? column.render(row[column.key], row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      
      {displayedData.length < sortedData.length && (
        <div className="flex justify-center p-6">
          <button
            onClick={() => setDisplayCount(prev => prev + maxRows)}
            className="px-6 py-2.5 bg-slate-900 text-white font-bold rounded-[16px] hover:bg-slate-800 transition-colors"
          >
            Load More ({sortedData.length - displayedData.length} remaining)
          </button>
        </div>
      )}
    </div>
  );
};

export default DataTable;
