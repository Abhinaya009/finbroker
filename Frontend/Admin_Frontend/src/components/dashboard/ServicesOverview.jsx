import React from 'react';
import { Badge, DataTable } from '../common';

/**
 * ServicesOverview Component
 * Displays list of published services across banks
 */
const ServicesOverview = ({ services = [] }) => {
  const getServiceTypeColor = (type) => {
    const typeMap = {
      loans: 'bg-blue-100 text-blue-700',
      cards: 'bg-purple-100 text-purple-700',
      savings: 'bg-green-100 text-green-700',
      fd: 'bg-amber-100 text-amber-700'
    };
    return typeMap[type] || 'bg-slate-100 text-slate-700';
  };

  const columns = [
    {
      key: 'name',
      label: 'Service Name',
      sortable: true,
      render: (val) => <span className="font-bold text-slate-900">{val}</span>
    },
    {
      key: 'type',
      label: 'Type',
      sortable: true,
      render: (val) => (
        <span className={`inline-block px-3 py-1 rounded-[10px] text-xs font-bold ${getServiceTypeColor(val)}`}>
          {val.charAt(0).toUpperCase() + val.slice(1)}
        </span>
      )
    },
    {
      key: 'bankName',
      label: 'Bank',
      sortable: true,
      render: (val) => <span className="font-semibold text-slate-900">{val}</span>
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (val) => {
        const variant = val === 'active' ? 'success' : val === 'inactive' ? 'danger' : 'warning';
        return <Badge variant={variant} label={val.charAt(0).toUpperCase() + val.slice(1)} size="sm" />;
      }
    },
    {
      key: 'interestRate',
      label: 'Interest Rate',
      sortable: true,
      render: (val) => <span className="font-bold text-slate-900">{val}%</span>
    },
    {
      key: 'adoptionCount',
      label: 'Adoptions',
      sortable: true,
      render: (val) => <span className="font-bold">{val.toLocaleString()}</span>
    },
    {
      key: 'createdDate',
      label: 'Created',
      sortable: true,
      render: (val) => new Date(val).toLocaleDateString('en-IN')
    }
  ];

  return (
    <DataTable 
      columns={columns} 
      data={services}
      maxRows={10}
    />
  );
};

export default ServicesOverview;
