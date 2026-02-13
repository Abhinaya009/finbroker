import React from 'react';
import { Badge, DataTable } from '../common';

/**
 * BanksOverview Component
 * Displays list of onboarded banks with key metrics
 */
const BanksOverview = ({ banks = [] }) => {
  const columns = [
    {
      key: 'name',
      label: 'Bank Name',
      sortable: true,
      render: (val, row) => (
        <div className="flex items-center gap-3">
          <span className="text-2xl">{row.logo}</span>
          <div>
            <p className="font-bold text-slate-900">{val}</p>
            <p className="text-xs text-slate-500 font-mono">{row.code}</p>
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (val) => {
        const variant = val === 'active' ? 'success' : val === 'pending' ? 'warning' : 'danger';
        return <Badge variant={variant} label={val.charAt(0).toUpperCase() + val.slice(1)} size="sm" />;
      }
    },
    {
      key: 'userCount',
      label: 'Users',
      sortable: true,
      render: (val) => <span className="font-bold">{val.toLocaleString()}</span>
    },
    {
      key: 'serviceCount',
      label: 'Services',
      sortable: true,
      render: (val) => <span className="font-bold">{val}</span>
    },
    {
      key: 'complaintCount',
      label: 'Open Complaints',
      sortable: true,
      render: (val) => (
        <Badge 
          variant={val > 5 ? 'danger' : val > 2 ? 'warning' : 'success'} 
          label={val.toString()}
          size="sm"
        />
      )
    },
    {
      key: 'monthlyGrowth',
      label: 'Monthly Growth',
      sortable: true,
      render: (val) => <span className="font-bold text-emerald-600">+{val}%</span>
    },
    {
      key: 'joinDate',
      label: 'Joined',
      sortable: true,
      render: (val) => new Date(val).toLocaleDateString('en-IN')
    }
  ];

  return (
    <DataTable 
      columns={columns} 
      data={banks}
      maxRows={8}
    />
  );
};

export default BanksOverview;
