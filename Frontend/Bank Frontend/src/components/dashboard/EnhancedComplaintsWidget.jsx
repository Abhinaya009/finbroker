import React, { useState } from 'react';
import { AlertCircle, Clock, User, CheckCircle, X, ExternalLink, AlertTriangle } from 'lucide-react';
import Badge from '../common/Badge';

const priorityColors = {
  high: 'bg-rose-100 text-rose-700 border-rose-300',
  medium: 'bg-orange-100 text-orange-700 border-orange-300',
  low: 'bg-blue-100 text-blue-700 border-blue-300',
};

const statusVariant = {
  Open: 'warning',
  'In Progress': 'info',
  Resolved: 'success',
};

const ComplaintDetailsDrawer = ({ complaint, onClose, onAssign, onResolve }) => {
  if (!complaint) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900 bg-opacity-50" onClick={onClose}></div>
      
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md">
          <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
            {/* Header */}
            <div className="bg-slate-900 px-6 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-white">{complaint.id}</h2>
                  <p className="text-sm text-slate-300 mt-1">{complaint.subject}</p>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 transition"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 px-6 py-6 space-y-6">
              {/* Status & Priority */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-2">Status</p>
                  <Badge label={complaint.status} variant={statusVariant[complaint.status]} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-2">Priority</p>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${priorityColors[complaint.priority]}`}>
                    {complaint.priority === 'high' && <AlertTriangle size={12} />}
                    {complaint.priority.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2">Details</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Service:</span>
                    <span className="font-semibold text-slate-900">{complaint.service}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Opened:</span>
                    <span className="font-semibold text-slate-900">{complaint.opened}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">SLA:</span>
                    <span className={`font-semibold ${complaint.slaRisk ? 'text-rose-600' : 'text-slate-900'}`}>
                      {complaint.sla}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Assigned to:</span>
                    <span className="font-semibold text-slate-900">{complaint.assignedTo || 'Unassigned'}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2">Description</p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {complaint.description || 'Customer reported an issue with loan approval process. Waiting for documentation verification.'}
                </p>
              </div>

              {/* Timeline */}
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-3">Activity Timeline</p>
                <div className="space-y-3">
                  {complaint.timeline?.map((event, idx) => (
                    <div key={idx} className="flex gap-3">
                      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-blue-500 mt-1.5"></div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{event.action}</p>
                        <p className="text-xs text-slate-500">{event.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="border-t border-slate-200 px-6 py-4 space-y-3">
              <button
                onClick={() => onAssign(complaint.id)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                <User size={16} />
                Assign to Me
              </button>
              <button
                onClick={() => onResolve(complaint.id)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-green-600 text-sm font-semibold text-white hover:bg-green-700 transition"
              >
                <CheckCircle size={16} />
                Mark as Resolved
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const EnhancedComplaintsWidget = ({ complaints, onViewAll }) => {
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // Calculate metrics
  const openCount = complaints.filter(c => c.status === 'Open').length;
  const highPriorityCount = complaints.filter(c => c.priority === 'high').length;
  const slaRiskCount = complaints.filter(c => c.slaRisk).length;

  // Show latest 5 complaints
  const recentComplaints = complaints.slice(0, 5);

  const handleAssign = (complaintId) => {
    console.log('Assigning complaint:', complaintId);
    // Add your assign logic here
    setSelectedComplaint(null);
  };

  const handleResolve = (complaintId) => {
    console.log('Resolving complaint:', complaintId);
    // Add your resolve logic here
    setSelectedComplaint(null);
  };

  const handleQuickAction = (action, complaintId, e) => {
    e.stopPropagation();
    console.log(`${action} complaint:`, complaintId);
    // Add your quick action logic here
  };

  return (
    <>
      <div className="space-y-6">
        {/* Metrics Cards */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500 rounded-xl">
                <AlertCircle size={20} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-900">{openCount}</p>
                <p className="text-xs font-semibold text-blue-700">Open</p>
              </div>
            </div>
          </div>

          <div className="bg-rose-50 rounded-2xl p-4 border border-rose-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-500 rounded-xl">
                <AlertTriangle size={20} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-rose-900">{highPriorityCount}</p>
                <p className="text-xs font-semibold text-rose-700">High Priority</p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 rounded-2xl p-4 border border-orange-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500 rounded-xl">
                <Clock size={20} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-900">{slaRiskCount}</p>
                <p className="text-xs font-semibold text-orange-700">SLA Risk</p>
              </div>
            </div>
          </div>
        </div>

        {/* Complaints List */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="divide-y divide-slate-200">
            {recentComplaints.map((complaint) => (
              <div
                key={complaint.id}
                onClick={() => setSelectedComplaint(complaint)}
                className="p-4 hover:bg-slate-50 cursor-pointer transition"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-sm font-bold text-slate-900">{complaint.id}</h4>
                      <Badge label={complaint.status} variant={statusVariant[complaint.status]} />
                      {complaint.priority === 'high' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-700">
                          <AlertTriangle size={10} />
                          HIGH
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 mb-1">{complaint.subject}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span>{complaint.service}</span>
                      <span>•</span>
                      <span>{complaint.opened}</span>
                      <span>•</span>
                      <span className={complaint.slaRisk ? 'text-rose-600 font-semibold' : ''}>
                        {complaint.sla}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={(e) => handleQuickAction('assign', complaint.id, e)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
                  >
                    <User size={12} />
                    Assign
                  </button>
                  <button
                    onClick={(e) => handleQuickAction('resolve', complaint.id, e)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-600 text-xs font-semibold text-white hover:bg-green-700 transition"
                  >
                    <CheckCircle size={12} />
                    Resolve
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All CTA */}
        <button
          onClick={onViewAll}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800 transition"
        >
          View All Complaints
          <ExternalLink size={16} />
        </button>
      </div>

      {/* Details Drawer */}
      {selectedComplaint && (
        <ComplaintDetailsDrawer
          complaint={selectedComplaint}
          onClose={() => setSelectedComplaint(null)}
          onAssign={handleAssign}
          onResolve={handleResolve}
        />
      )}
    </>
  );
};

export default EnhancedComplaintsWidget;
