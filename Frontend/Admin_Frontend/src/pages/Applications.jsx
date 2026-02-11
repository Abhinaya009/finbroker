import React, { useState } from 'react';
import {
  PageHeader,
  SectionCard,
} from '../components/common';
import { BANK_APPLICATIONS_DATA, USER_KYC_APPLICATIONS_DATA } from '../data/dummyData';
import {
  CheckCircle,
  XCircle,
  Clock,
  Building2,
  Mail,
  FileText,
  Calendar,
  AlertCircle,
  CreditCard,
  DollarSign,
  Briefcase,
  User,
} from 'lucide-react';

/**
 * Applications Component
 * Manages bank registration and user KYC applications
 * 
 * Features:
 * - View pending bank and KYC applications
 * - Approve/Reject applications with confirmation
 * - View processed applications (approved & rejected)
 * - Tab-based navigation between different application types and statuses
 */

// TODO: APPLICATIONS API INTEGRATION
// This page manages bank and KYC application approvals
//
// 1. GET /api/applications/banks
//    Purpose: Fetch all bank onboarding applications, optionally filtered by status
//    Query Parameters: status (pending|approved|rejected), page, limit
//    Expected Response: Array<{
//      id: string,
//      bankName: string,
//      code: string,
//      registrationNumber: string,
//      email: string,
//      phone: string,
//      address: string,
//      city: string,
//      state: string,
//      pincode: string,
//      status: 'pending' | 'approved' | 'rejected',
//      submissionDate: string,
//      approvalDate?: string,
//      rejectionDate?: string,
//      rejectionReason?: string
//    }>
//
// 2. GET /api/applications/kyc
//    Purpose: Fetch all user KYC applications, optionally filtered by status
//    Query Parameters: status (pending|approved|rejected), page, limit
//    Expected Response: Array<{
//      id: string,
//      userId: string,
//      userName: string,
//      email: string,
//      panNumber: string,
//      aadharNumber: string,
//      cibilScore: number,
//      monthlyIncome: number,
//      documentStatus: 'verified' | 'pending' | 'rejected',
//      status: 'pending' | 'approved' | 'rejected',
//      submissionDate: string,
//      approvalDate?: string,
//      rejectionDate?: string,
//      rejectionReason?: string
//    }>
//
// 3. PUT /api/applications/{type}/{applicationId}/approve
//    HTTP Method: PUT
//    Purpose: Approve a bank or KYC application
//    URL Parameters: type (bank|kyc), applicationId (string)
//    Request Body: { approvedBy: string, approvalNotes?: string }
//    Expected Response: { success: boolean, message: string, approvalDate: string }
//
// 4. PUT /api/applications/{type}/{applicationId}/reject
//    HTTP Method: PUT
//    Purpose: Reject a bank or KYC application
//    URL Parameters: type (bank|kyc), applicationId (string)
//    Request Body: { reason: string, rejectionNotes?: string, rejectedBy: string }
//    Expected Response: { success: boolean, message: string, rejectionDate: string }

const Applications = () => {
  const [activeTab, setActiveTab] = useState('bank-pending');
  const [applicationsState, setApplicationsState] = useState({
    bank: BANK_APPLICATIONS_DATA,
    kyc: USER_KYC_APPLICATIONS_DATA,
  });
  const [confirmAction, setConfirmAction] = useState(null);

  // Separate applications by status for banks
  const bankPending = applicationsState.bank.filter(app => app.status === 'pending');
  const bankApproved = applicationsState.bank.filter(app => app.status === 'approved');
  const bankRejected = applicationsState.bank.filter(app => app.status === 'rejected');

  // Separate applications by status for KYC
  const kycPending = applicationsState.kyc.filter(app => app.status === 'pending');
  const kycApproved = applicationsState.kyc.filter(app => app.status === 'approved');
  const kycRejected = applicationsState.kyc.filter(app => app.status === 'rejected');

  const handleApprove = (applicationId, type) => {
    // TODO: REPLACE WITH API CALL
    // HTTP Method: PUT
    // Endpoint: /api/applications/{type}/{applicationId}/approve
    // Purpose: Approve a bank or KYC application
    // URL Parameters: type (bank|kyc), applicationId (string)
    // Request Body: { approvedBy: string, approvalNotes?: string }
    // Expected Response: { success: boolean, message: string, approvalDate: string }
    // Sample API call (commented out):
    // const response = await fetch(`/api/applications/${type}/${applicationId}/approve`, {
    //   method: 'PUT',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${localStorage.getItem('authToken')}`
    //   },
    //   body: JSON.stringify({
    //     approvedBy: localStorage.getItem('adminId'),
    //     approvalNotes: 'Approved by administrator'
    //   })
    // });

    // MOCK: Show confirmation modal
    setConfirmAction({
      type: 'approve',
      applicationId,
      applicationType: type,
      onConfirm: () => {
        setApplicationsState((prev) => ({
          ...prev,
          [type]: prev[type].map((app) =>
            app.id === applicationId
              ? {
                  ...app,
                  status: 'approved',
                  approvalDate: new Date().toISOString().split('T')[0],
                }
              : app
          ),
        }));
        setConfirmAction(null);
      },
    });
  };

  const handleReject = (applicationId, type) => {
    // TODO: REPLACE WITH API CALL
    // HTTP Method: PUT
    // Endpoint: /api/applications/{type}/{applicationId}/reject
    // Purpose: Reject a bank or KYC application
    // URL Parameters: type (bank|kyc), applicationId (string)
    // Request Body: { reason: string, rejectionNotes?: string, rejectedBy: string }
    // Expected Response: { success: boolean, message: string, rejectionDate: string }
    // Sample API call (commented out):
    // const response = await fetch(`/api/applications/${type}/${applicationId}/reject`, {
    //   method: 'PUT',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${localStorage.getItem('authToken')}`
    //   },
    //   body: JSON.stringify({
    //     reason: 'Application does not meet requirements',
    //     rejectionNotes: rejectionReason,
    //     rejectedBy: localStorage.getItem('adminId')
    //   })
    // });

    // MOCK: Show confirmation modal with reason input
    setConfirmAction({
      type: 'reject',
      applicationId,
      applicationType: type,
      rejectionReason: '',
      onConfirm: (reason) => {
        setApplicationsState((prev) => ({
          ...prev,
          [type]: prev[type].map((app) =>
            app.id === applicationId
              ? {
                  ...app,
                  status: 'rejected',
                  rejectionDate: new Date().toISOString().split('T')[0],
                  rejectionReason: reason || 'Application rejected by administrator',
                }
              : app
          ),
        }));
        setConfirmAction(null);
      },
    });
  };

  // Bank Application Card Component
  const BankApplicationCard = ({ application, isPending = true }) => {
    const statusColors = {
      pending: 'bg-amber-50 text-amber-700 border-amber-200',
      approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      rejected: 'bg-red-50 text-red-700 border-red-200',
    };

    const statusIcons = {
      pending: <Clock size={16} />,
      approved: <CheckCircle size={16} />,
      rejected: <XCircle size={16} />,
    };

    return (
      <SectionCard>
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-black text-slate-900 mb-1">
                {application.bankName}
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                {application.licenseNumber}
              </p>
            </div>
            <div
              className={`
                inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border
                ${statusColors[application.status]}
              `}
            >
              {statusIcons[application.status]}
              {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <Building2 size={14} />
                Contact Person
              </p>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                {application.contactPerson}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <Mail size={14} />
                Email
              </p>
              <p className="text-sm font-mono text-blue-600 mt-1">
                {application.contactEmail}
              </p>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <Calendar size={14} />
                Applied Date
              </p>
              <p className="text-sm text-slate-900 mt-1">
                {new Date(application.appliedDate).toLocaleDateString('en-IN')}
              </p>
            </div>
            {(application.approvalDate || application.rejectionDate) && (
              <div>
                <p className="text-xs text-slate-500 font-semibold">Action Taken</p>
                <p className="text-sm text-slate-900 mt-1">
                  {new Date(application.approvalDate || application.rejectionDate).toLocaleDateString('en-IN')}
                </p>
              </div>
            )}
          </div>

          {/* Rejection Reason (if applicable) */}
          {application.rejectionReason && (
            <div className="pt-3 border-t border-red-200 bg-red-50 p-3 rounded-[12px]">
              <p className="text-xs text-red-700 font-semibold mb-2">Rejection Reason:</p>
              <p className="text-sm text-red-700">
                {application.rejectionReason}
              </p>
            </div>
          )}

          {/* Action Buttons (Pending Only) */}
          {isPending && (
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => handleApprove(application.id, 'bank')}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 text-white font-bold rounded-[12px] hover:bg-emerald-700 transition-colors"
              >
                <CheckCircle size={18} />
                Approve
              </button>
              <button
                onClick={() => handleReject(application.id, 'bank')}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 text-white font-bold rounded-[12px] hover:bg-red-700 transition-colors"
              >
                <XCircle size={18} />
                Reject
              </button>
            </div>
          )}

          {/* Info Message for Handled Applications */}
          {!isPending && (
            <div className="pt-3 border-t border-blue-200 bg-blue-50 p-3 rounded-[12px]">
              <p className="text-xs text-blue-700 font-semibold flex items-center gap-2">
                <AlertCircle size={14} />
                Application already processed
              </p>
            </div>
          )}
        </div>
      </SectionCard>
    );
  };

  // User KYC Card Component
  const UserKYCCard = ({ application, isPending = true }) => {
    const statusColors = {
      pending: 'bg-amber-50 text-amber-700 border-amber-200',
      approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      rejected: 'bg-red-50 text-red-700 border-red-200',
    };

    const statusIcons = {
      pending: <Clock size={16} />,
      approved: <CheckCircle size={16} />,
      rejected: <XCircle size={16} />,
    };

    return (
      <SectionCard>
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-black text-slate-900 mb-1">
                {application.userName}
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                {application.panNumber}
              </p>
            </div>
            <div
              className={`
                inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border
                ${statusColors[application.status]}
              `}
            >
              {statusIcons[application.status]}
              {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <Mail size={14} />
                Email
              </p>
              <p className="text-sm font-mono text-blue-600 mt-1">
                {application.email}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <CreditCard size={14} />
                PAN Number
              </p>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                {application.panNumber}
              </p>
            </div>
          </div>

          {/* Financial Information */}
          <div className="grid grid-cols-2 gap-3 pt-3">
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <DollarSign size={14} />
                Annual Income
              </p>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                {application.annualIncome}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <Briefcase size={14} />
                Occupation
              </p>
              <p className="text-sm text-slate-900 mt-1">
                {application.occupation}
              </p>
            </div>
          </div>

          {/* PAN Card Display */}
          <div className="pt-3 border-t border-slate-100">
            <p className="text-xs text-slate-500 font-semibold mb-2 flex items-center gap-2">
              <FileText size={14} />
              PAN Card Photo
            </p>
            <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-[12px] p-4 flex items-center justify-center min-h-24">
              <div className="text-center">
                <CreditCard size={24} className="text-slate-400 mx-auto mb-1" />
                <p className="text-xs text-slate-500">{application.panCard}</p>
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 gap-3 pt-3 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <Calendar size={14} />
                Submitted Date
              </p>
              <p className="text-sm text-slate-900 mt-1">
                {new Date(application.submittedDate).toLocaleDateString('en-IN')}
              </p>
            </div>
          </div>

          {/* Rejection Reason (if applicable) */}
          {application.rejectionReason && (
            <div className="pt-3 border-t border-red-200 bg-red-50 p-3 rounded-[12px]">
              <p className="text-xs text-red-700 font-semibold mb-2">Rejection Reason:</p>
              <p className="text-sm text-red-700">
                {application.rejectionReason}
              </p>
            </div>
          )}

          {/* Action Buttons (Pending Only) */}
          {isPending && (
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => handleApprove(application.id, 'kyc')}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 text-white font-bold rounded-[12px] hover:bg-emerald-700 transition-colors"
              >
                <CheckCircle size={18} />
                Approve
              </button>
              <button
                onClick={() => handleReject(application.id, 'kyc')}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 text-white font-bold rounded-[12px] hover:bg-red-700 transition-colors"
              >
                <XCircle size={18} />
                Reject
              </button>
            </div>
          )}

          {/* Info Message for Handled Applications */}
          {!isPending && (
            <div className="pt-3 border-t border-blue-200 bg-blue-50 p-3 rounded-[12px]">
              <p className="text-xs text-blue-700 font-semibold flex items-center gap-2">
                <AlertCircle size={14} />
                Application already processed
              </p>
            </div>
          )}
        </div>
      </SectionCard>
    );
  };

  // Confirmation Modal Component
  const ConfirmationModal = ({ action }) => {
    const [rejectionReason, setRejectionReason] = useState('');

    if (!action) return null;

    const isReject = action.type === 'reject';
    const isBank = action.applicationType === 'bank';
    const title = isReject ? 'Reject Application' : 'Approve Application';
    const description = isReject
      ? `Are you sure you want to reject this ${isBank ? 'bank' : 'KYC'} application?`
      : `Are you sure you want to approve this ${isBank ? 'bank' : 'KYC'} application?`;

    const allApps = isBank ? applicationsState.bank : applicationsState.kyc;
    const app = allApps.find(a => a.id === action.applicationId);

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
        <div className="bg-white rounded-[24px] w-full max-w-md shadow-xl animate-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className={`px-6 py-4 border-b border-slate-200 ${isReject ? 'bg-red-50' : 'bg-emerald-50'}`}>
            <h2 className={`text-lg font-black ${isReject ? 'text-red-700' : 'text-emerald-700'}`}>
              {title}
            </h2>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              {description}
            </p>

            <div className="bg-slate-50 p-3 rounded-[12px] border border-slate-200">
              <p className="text-xs text-slate-500 font-semibold">
                {isBank ? 'Bank Name' : 'User Name'}
              </p>
              <p className="text-sm font-bold text-slate-900 mt-1">
                {isBank ? app?.bankName : app?.userName}
              </p>
            </div>

            {isReject && (
              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-2">
                  Rejection Reason (Optional)
                </label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Provide a reason for rejection..."
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  rows="3"
                />
              </div>
            )}

            {!isReject && !isBank && (
              <p className="text-xs text-blue-600 bg-blue-50 p-3 rounded-[12px]">
                ✓ This user KYC will be approved and they can access services on the platform
              </p>
            )}

            {!isReject && isBank && (
              <p className="text-xs text-blue-600 bg-blue-50 p-3 rounded-[12px]">
                ✓ This bank will be activated and able to publish services on the platform
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="flex gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
            <button
              onClick={() => setConfirmAction(null)}
              className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-900 font-bold rounded-[12px] hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => action.onConfirm(rejectionReason || null)}
              className={`flex-1 px-4 py-2.5 text-white font-bold rounded-[12px] transition-colors ${
                isReject
                  ? 'bg-red-600 hover:bg-red-700'
                  : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              {isReject ? 'Reject' : 'Approve'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Applications"
        description="Review and manage bank registration and user KYC applications"
      />

      {/* Tabs */}
      <div className="border-b border-slate-200 overflow-x-auto">
        <div className="flex gap-1">
          {[
            { id: 'bank-pending', label: 'Bank (Pending)', count: bankPending.length },
            { id: 'bank-approved', label: 'Bank (Approved)', count: bankApproved.length },
            { id: 'bank-rejected', label: 'Bank (Rejected)', count: bankRejected.length },
            { id: 'kyc-pending', label: 'KYC (Pending)', count: kycPending.length },
            { id: 'kyc-approved', label: 'KYC (Approved)', count: kycApproved.length },
            { id: 'kyc-rejected', label: 'KYC (Rejected)', count: kycRejected.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-3 font-bold text-sm rounded-t-[12px] transition-all whitespace-nowrap
                ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }
              `}
            >
              {tab.label}
              <span className="ml-2 font-black">({tab.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bank Applications - Pending */}
      {activeTab === 'bank-pending' && (
        <div className="space-y-6">
          {bankPending.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              {bankPending.map((application) => (
                <BankApplicationCard
                  key={application.id}
                  application={application}
                  isPending={true}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <CheckCircle size={48} className="text-emerald-500 mb-4" />
              <h3 className="text-xl font-black text-slate-900 mb-2">
                No Pending Bank Applications
              </h3>
              <p className="text-slate-600">All applications have been reviewed</p>
            </div>
          )}
        </div>
      )}

      {/* Bank Applications - Approved */}
      {activeTab === 'bank-approved' && (
        <div className="space-y-6">
          {bankApproved.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              {bankApproved.map((application) => (
                <BankApplicationCard
                  key={application.id}
                  application={application}
                  isPending={false}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <AlertCircle size={48} className="text-slate-400 mb-4" />
              <h3 className="text-xl font-black text-slate-900 mb-2">
                No Approved Bank Applications
              </h3>
              <p className="text-slate-600">Approved applications will appear here</p>
            </div>
          )}
        </div>
      )}

      {/* Bank Applications - Rejected */}
      {activeTab === 'bank-rejected' && (
        <div className="space-y-6">
          {bankRejected.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              {bankRejected.map((application) => (
                <BankApplicationCard
                  key={application.id}
                  application={application}
                  isPending={false}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <AlertCircle size={48} className="text-slate-400 mb-4" />
              <h3 className="text-xl font-black text-slate-900 mb-2">
                No Rejected Bank Applications
              </h3>
              <p className="text-slate-600">Rejected applications will appear here</p>
            </div>
          )}
        </div>
      )}

      {/* KYC Applications - Pending */}
      {activeTab === 'kyc-pending' && (
        <div className="space-y-6">
          {kycPending.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              {kycPending.map((application) => (
                <UserKYCCard
                  key={application.id}
                  application={application}
                  isPending={true}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <CheckCircle size={48} className="text-emerald-500 mb-4" />
              <h3 className="text-xl font-black text-slate-900 mb-2">
                No Pending KYC Applications
              </h3>
              <p className="text-slate-600">All applications have been reviewed</p>
            </div>
          )}
        </div>
      )}

      {/* KYC Applications - Approved */}
      {activeTab === 'kyc-approved' && (
        <div className="space-y-6">
          {kycApproved.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              {kycApproved.map((application) => (
                <UserKYCCard
                  key={application.id}
                  application={application}
                  isPending={false}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <AlertCircle size={48} className="text-slate-400 mb-4" />
              <h3 className="text-xl font-black text-slate-900 mb-2">
                No Approved KYC Applications
              </h3>
              <p className="text-slate-600">Approved applications will appear here</p>
            </div>
          )}
        </div>
      )}

      {/* KYC Applications - Rejected */}
      {activeTab === 'kyc-rejected' && (
        <div className="space-y-6">
          {kycRejected.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              {kycRejected.map((application) => (
                <UserKYCCard
                  key={application.id}
                  application={application}
                  isPending={false}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <AlertCircle size={48} className="text-slate-400 mb-4" />
              <h3 className="text-xl font-black text-slate-900 mb-2">
                No Rejected KYC Applications
              </h3>
              <p className="text-slate-600">Rejected applications will appear here</p>
            </div>
          )}
        </div>
      )}

      {/* Confirmation Modal */}
      <ConfirmationModal action={confirmAction} />
    </div>
  );
};

export default Applications;
