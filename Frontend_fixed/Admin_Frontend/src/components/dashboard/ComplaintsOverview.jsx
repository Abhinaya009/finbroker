import React from 'react';
import { Badge, DataTable } from '../common';

/**
 * ComplaintsOverview Component
 * Displays recent complaints with status and severity
 */
const ComplaintsOverview = ({ complaints = [] }) => {
  const getSeverityColor = (severity) => {
    const severityMap = {
      critical: 'danger',
      high: 'warning',
      medium: 'info',
      low: 'default'
    };
    return severityMap[severity] || 'default';
  };

  const getStatusColor = (status) => {
    const statusMap = {
      open: 'danger',
      in_progress: 'warning',
      resolved: 'success'
    };
    return statusMap[status] || 'default';
  };

  const columns = [
    {
      key: 'id',
      label: 'ID',
      sortable: true,
      render: (val) => <span className="font-mono font-bold text-xs">{val}</span>
    },
    {
      key: 'userName',
      label: 'User',
      sortable: true
    },
    {
      key: 'bankName',
      label: 'Bank',
      sortable: true
    },
    {
      key: 'subject',
      label: 'Subject',
      render: (val) => <span className="truncate max-w-xs">{val}</span>
    },
    {
      key: 'severity',
      label: 'Severity',
      sortable: true,
      render: (val) => <Badge variant={getSeverityColor(val)} label={val.charAt(0).toUpperCase() + val.slice(1)} size="sm" />
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (val) => {
        const statusText = val.replace('_', ' ').toUpperCase();
        return <Badge variant={getStatusColor(val)} label={statusText} size="sm" />;
      }
    },
    {
      key: 'createdDate',
      label: 'Date',
      sortable: true,
      render: (val) => new Date(val).toLocaleDateString('en-IN')
    }
  ];

  return (
    <DataTable 
      columns={columns} 
      data={complaints}
      maxRows={10}
    />
  );
};

export default ComplaintsOverview;
