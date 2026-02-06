/**
 * ApplicationDetails - Detailed view of a single application
 * Shows user info, documents, audit trail, and action buttons
 */

import { useState } from 'react';
import { X, Download, Clock, User, Mail, Phone, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { useApplications } from '../../context/ApplicationsContext';
import { formatStatus, formatType } from '../../data/applicationsData';

const ApplicationDetails = ({ applicationId, onClose }) => {
  const { applications, updateApplicationStatus, requestMoreInfo, addAuditEntry, addNotification } =
    useApplications();
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [actionType, setActionType] = useState(null);
  const [actionNotes, setActionNotes] = useState('');

  const application = applications.find((app) => app.id === applicationId);

  if (!application) {
    return (
      <div className="bg-white p-8 text-center">
        <p className="text-slate-600">Application not found</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleAction = (type) => {
    setActionType(type);
    setIsActionModalOpen(true);
    setActionNotes('');
  };

  const submitAction = () => {
    if (!actionNotes.trim() && actionType !== 'approve') {
      addNotification('Please add notes before proceeding', 'warning');
      return;
    }

    if (actionType === 'approve') {
      updateApplicationStatus(applicationId, 'approved', actionNotes);
    } else if (actionType === 'reject') {
      updateApplicationStatus(applicationId, 'rejected', actionNotes);
    } else if (actionType === 'request_info') {
      requestMoreInfo(applicationId, actionNotes);
    }

    setIsActionModalOpen(false);
    setActionNotes('');
  };

  const canTakeAction = application.status !== 'approved' && application.status !== 'rejected';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 overflow-y-auto">
      <div className="min-h-screen flex items-start justify-end">
        <div className="bg-white w-full max-w-3xl h-screen overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-6 flex items-center justify-between shadow-lg z-10">
            <div>
              <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider">Application</p>
              <h2 className="text-2xl font-bold text-white">{application.id}</h2>
              <p className="text-sm text-slate-300 mt-1">{application.userName}</p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-300 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            {/* Status Overview */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-blue-700 uppercase mb-1">Status</p>
                  <p className="text-lg font-bold text-blue-900">{formatStatus(application.status)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-blue-700 uppercase mb-1">Type</p>
                  <p className="text-lg font-bold text-blue-900">{formatType(application.type)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-blue-700 uppercase mb-1">Submitted</p>
                  <p className="text-sm font-medium text-blue-900">{formatDate(application.submittedDate)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-blue-700 uppercase mb-1">Admin Verified</p>
                  <p className="text-lg font-bold text-blue-900">
                    {application.adminVerified ? 'Yes' : 'No'}
                  </p>
                </div>
              </div>
            </div>

            {/* User Information */}
            <div className="border border-slate-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <User size={20} />
                User Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Name</p>
                  <p className="text-slate-900 font-medium">{application.userName}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Email</p>
                  <p className="text-slate-900 font-medium">{application.userEmail}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Phone</p>
                  <p className="text-slate-900 font-medium">{application.userPhone}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Date of Birth</p>
                  <p className="text-slate-900 font-medium">{application.userInfo.dateOfBirth}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Occupation</p>
                  <p className="text-slate-900 font-medium">{application.userInfo.occupation}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Annual Income</p>
                  <p className="text-slate-900 font-medium">
                    ₹{application.userInfo.annualIncome.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Address</p>
                  <p className="text-slate-900 font-medium">{application.userInfo.address}</p>
                </div>
              </div>
            </div>

            {/* Documents */}
            <div className="border border-slate-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <FileText size={20} />
                Uploaded Documents
              </h3>
              <div className="space-y-3">
                {application.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex items-center gap-3 flex-1">
                      <FileText size={20} className="text-slate-400" />
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{doc.name}</p>
                        <p className="text-xs text-slate-500">{doc.uploadedDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2.5 py-1 rounded text-xs font-medium ${
                          doc.status === 'verified'
                            ? 'bg-green-100 text-green-700'
                            : doc.status === 'rejected'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                      </span>
                      <button className="px-3 py-1 text-slate-700 hover:text-slate-900 flex items-center gap-1 text-sm font-medium">
                        <Download size={16} />
                        Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Admin Notes */}
            {application.adminNotes && (
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6">
                <h3 className="text-sm font-bold text-purple-900 uppercase mb-2">Admin Notes</h3>
                <p className="text-purple-900">{application.adminNotes}</p>
              </div>
            )}

            {/* Audit Trail */}
            <div className="border border-slate-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Clock size={20} />
                Audit Trail
              </h3>
              <div className="space-y-4">
                {application.auditTrail.map((entry, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{entry.action}</p>
                      <p className="text-xs text-slate-500 mt-1">{formatDate(entry.timestamp)}</p>
                      <p className="text-xs text-slate-600 mt-1">
                        <span className="font-medium">By:</span> {entry.actor}
                      </p>
                      {entry.notes && (
                        <p className="text-sm text-slate-700 mt-2 bg-slate-50 p-2 rounded">
                          {entry.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            {canTakeAction && (
              <div className="flex gap-3 sticky bottom-0 bg-white pt-6 border-t border-slate-200">
                <button
                  onClick={() => handleAction('approve')}
                  className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle size={18} />
                  Approve Application
                </button>
                <button
                  onClick={() => handleAction('reject')}
                  className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <X size={18} />
                  Reject Application
                </button>
                <button
                  onClick={() => handleAction('request_info')}
                  className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <AlertCircle size={18} />
                  Request Info
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Modal */}
      {isActionModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl max-w-md w-full mx-4 p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              {actionType === 'approve' && 'Approve Application'}
              {actionType === 'reject' && 'Reject Application'}
              {actionType === 'request_info' && 'Request Additional Information'}
            </h3>

            <textarea
              value={actionNotes}
              onChange={(e) => setActionNotes(e.target.value)}
              placeholder={
                actionType === 'approve'
                  ? 'Add approval notes (optional)...'
                  : 'Add detailed notes...'
              }
              className="w-full h-32 p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setIsActionModalOpen(false)}
                className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={submitAction}
                className={`flex-1 px-4 py-2.5 text-white font-medium rounded-lg transition-colors ${
                  actionType === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {actionType === 'approve' && 'Approve'}
                {actionType === 'reject' && 'Reject'}
                {actionType === 'request_info' && 'Send Request'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationDetails;
