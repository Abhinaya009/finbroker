import React, { useState } from 'react';
import { COMPLAINTS_DATA } from '../data/dummyData';
import { PageHeader, SectionCard } from '../components/common';
import { AlertCircle, CheckCircle, Calendar, Building2, User } from 'lucide-react';

const ComplaintDesk = () => {
  const [activeTab, setActiveTab] = useState('active');

  // Separate complaints into active and closed
  const activeComplaints = COMPLAINTS_DATA.filter(c => c.status !== 'resolved');
  const closedComplaints = COMPLAINTS_DATA.filter(c => c.status === 'resolved');

  const ComplaintCard = ({ complaint }) => {
    const statusColor = {
      open: 'bg-red-50 text-red-700 border-red-200',
      'in-progress': 'bg-amber-50 text-amber-700 border-amber-200',
      resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    };

    const statusIcon = {
      open: <AlertCircle size={16} />,
      'in-progress': <AlertCircle size={16} />,
      resolved: <CheckCircle size={16} />,
    };

    return (
      <SectionCard>
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-black text-slate-900 mb-2">
                Complaint #{complaint.id}
              </h3>
              <p className="text-sm text-slate-600 mb-3">{complaint.subject}</p>
            </div>
            <div
              className={`
                inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border
                ${statusColor[complaint.status]}
              `}
            >
              {statusIcon[complaint.status]}
              {complaint.status.charAt(0).toUpperCase() +
                complaint.status.slice(1).replace('-', ' ')}
            </div>
          </div>

          {/* User & Bank Details */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <User size={14} />
                User
              </p>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                {complaint.userName}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <Building2 size={14} />
                Bank
              </p>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                {complaint.bankName}
              </p>
            </div>
          </div>

          {/* Category & Severity */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-slate-500 font-semibold">Service Category</p>
              <p className="text-sm text-slate-900 mt-1">
                {complaint.category || 'General'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold">Severity</p>
              <span
                className={`
                  inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1
                  ${
                    complaint.severity === 'critical'
                      ? 'bg-red-100 text-red-700'
                      : complaint.severity === 'high'
                      ? 'bg-orange-100 text-orange-700'
                      : complaint.severity === 'medium'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-blue-100 text-blue-700'
                  }
                `}
              >
                {complaint.severity.charAt(0).toUpperCase() + complaint.severity.slice(1)}
              </span>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <Calendar size={14} />
                Date Raised
              </p>
              <p className="text-sm text-slate-900 mt-1">
                {new Date(complaint.createdDate).toLocaleDateString()}
              </p>
            </div>
            {complaint.status === 'resolved' && (
              <div>
                <p className="text-xs text-slate-500 font-semibold">Resolved</p>
                <p className="text-sm text-slate-900 mt-1">
                  {new Date(complaint.resolvedDate || complaint.createdDate).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="pt-3 border-t border-slate-100">
            <p className="text-xs text-slate-500 font-semibold mb-2">Description</p>
            <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-[12px]">
              {complaint.description || complaint.subject}
            </p>
          </div>

          {/* View-Only Notice */}
          <div className="pt-3 border-t border-slate-100 bg-blue-50 border border-blue-200 p-3 rounded-[12px]">
            <p className="text-xs text-blue-700 font-semibold">
              ℹ️ View-only access • No actions available
            </p>
          </div>
        </div>
      </SectionCard>
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Complaint Desk"
        description="View and monitor all complaint history across the platform"
      />

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        {[
          {
            id: 'active',
            label: 'Active Complaints',
            count: activeComplaints.length,
          },
          {
            id: 'closed',
            label: 'Closed Complaints',
            count: closedComplaints.length,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-6 py-3 font-bold text-sm rounded-t-[12px] transition-all
              ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }
            `}
          >
            {tab.label}
            <span className="ml-2 font-black text-lg">({tab.count})</span>
          </button>
        ))}
      </div>

      {/* Active Complaints Tab */}
      {activeTab === 'active' && (
        <div className="space-y-6">
          {activeComplaints.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeComplaints.map((complaint) => (
                <ComplaintCard key={complaint.id} complaint={complaint} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <CheckCircle size={48} className="text-emerald-500 mb-4" />
              <h3 className="text-xl font-black text-slate-900 mb-2">
                No Active Complaints
              </h3>
              <p className="text-slate-600">All complaints have been resolved!</p>
            </div>
          )}
        </div>
      )}

      {/* Closed Complaints Tab */}
      {activeTab === 'closed' && (
        <div className="space-y-6">
          {closedComplaints.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {closedComplaints.map((complaint) => (
                <ComplaintCard key={complaint.id} complaint={complaint} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <AlertCircle size={48} className="text-slate-400 mb-4" />
              <h3 className="text-xl font-black text-slate-900 mb-2">
                No Closed Complaints
              </h3>
              <p className="text-slate-600">All complaints are still active.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ComplaintDesk;
