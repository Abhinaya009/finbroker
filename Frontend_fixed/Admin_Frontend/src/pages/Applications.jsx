import React, { useState, useEffect } from 'react';
import {
  PageHeader,
  SectionCard,
} from '../components/common';
import {
  fetchPendingBanks,
  fetchApprovedBanks,
  fetchRejectedBanks,
  fetchPendingKyc,
  fetchApprovedKyc,
  fetchRejectedKyc,
  approveBank,
  rejectBank,
  updateKycStatus,
  fetchUsers,
} from '../services/api';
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
  Loader2,
  RefreshCw,
} from 'lucide-react';

const Applications = () => {
  const [activeTab, setActiveTab] = useState('bank-pending');
  const [confirmAction, setConfirmAction] = useState(null);
  const [loading, setLoading] = useState(true);

  // Bank state (real API)
  const [bankPending, setBankPending] = useState([]);
  const [bankApproved, setBankApproved] = useState([]);
  const [bankRejected, setBankRejected] = useState([]);

  // KYC state (real API)
  const [kycPending, setKycPending] = useState([]);
  const [kycApproved, setKycApproved] = useState([]);
  const [kycRejected, setKycRejected] = useState([]);

  // Users lookup map: userId -> user object
  const [usersMap, setUsersMap] = useState({});

  const loadAll = async () => {
    setLoading(true);
    try {
      const [bp, ba, br, kp, ka, kr, allUsers] = await Promise.all([
        fetchPendingBanks(),
        fetchApprovedBanks(),
        fetchRejectedBanks(),
        fetchPendingKyc(),
        fetchApprovedKyc(),
        fetchRejectedKyc(),
        fetchUsers().catch(() => []),
      ]);
      setBankPending(bp);
      setBankApproved(ba);
      setBankRejected(br);
      setKycPending(kp);
      setKycApproved(ka);
      setKycRejected(kr);

      // Build userId -> user map
      const map = {};
      if (Array.isArray(allUsers)) {
        allUsers.forEach((u) => { map[u.userId] = u; });
      }
      setUsersMap(map);
    } catch (err) {
      console.error('Failed to fetch applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  // Bank approve/reject
  const handleBankApprove = (bankId, bankName) => {
    setConfirmAction({
      type: 'approve',
      applicationType: 'bank',
      name: bankName,
      onConfirm: async () => {
        try {
          setConfirmAction((prev) => ({ ...prev, loading: true }));
          await approveBank(bankId);
          await loadAll();
        } catch (err) {
          alert(`Failed: ${err.message}`);
        }
        setConfirmAction(null);
      },
    });
  };

  const handleBankReject = (bankId, bankName) => {
    setConfirmAction({
      type: 'reject',
      applicationType: 'bank',
      name: bankName,
      onConfirm: async () => {
        try {
          setConfirmAction((prev) => ({ ...prev, loading: true }));
          await rejectBank(bankId);
          await loadAll();
        } catch (err) {
          alert(`Failed: ${err.message}`);
        }
        setConfirmAction(null);
      },
    });
  };

  // KYC approve/reject
  const handleKycApprove = (userId, userName) => {
    setConfirmAction({
      type: 'approve',
      applicationType: 'kyc',
      name: userName || `User #${userId}`,
      onConfirm: async () => {
        try {
          setConfirmAction((prev) => ({ ...prev, loading: true }));
          await updateKycStatus(userId, true);
          await loadAll();
        } catch (err) {
          alert(`Failed: ${err.message}`);
        }
        setConfirmAction(null);
      },
    });
  };

  const handleKycReject = (userId, userName) => {
    setConfirmAction({
      type: 'reject',
      applicationType: 'kyc',
      name: userName || `User #${userId}`,
      onConfirm: async () => {
        try {
          setConfirmAction((prev) => ({ ...prev, loading: true }));
          await updateKycStatus(userId, false);
          await loadAll();
        } catch (err) {
          alert(`Failed: ${err.message}`);
        }
        setConfirmAction(null);
      },
    });
  };

  // ======== CARD COMPONENTS ========

  const StatusBadge = ({ status }) => {
    const config = {
      Pending: 'bg-amber-50 text-amber-700 border-amber-200',
      pending: 'bg-amber-50 text-amber-700 border-amber-200',
      Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      Rejected: 'bg-red-50 text-red-700 border-red-200',
      rejected: 'bg-red-50 text-red-700 border-red-200',
    };
    const icons = {
      Pending: <Clock size={16} />,
      pending: <Clock size={16} />,
      Approved: <CheckCircle size={16} />,
      approved: <CheckCircle size={16} />,
      Rejected: <XCircle size={16} />,
      rejected: <XCircle size={16} />,
    };
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${config[status] || ''}`}>
        {icons[status]}
        {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
      </div>
    );
  };

  // Bank Card
  const BankCard = ({ bank, isPending }) => (
    <SectionCard>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-black text-slate-900 mb-1">{bank.name}</h3>
            <p className="text-xs text-slate-500 font-mono">{bank.licenseNumber}</p>
          </div>
          <StatusBadge status={isPending ? 'Pending' : (bankApproved.find(b => b.bankId === bank.bankId) ? 'Approved' : 'Rejected')} />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-500 font-semibold flex items-center gap-2"><Mail size={14} /> Email</p>
            <p className="text-sm font-mono text-blue-600 mt-1">{bank.contactEmail}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold flex items-center gap-2"><Calendar size={14} /> Registered</p>
            <p className="text-sm text-slate-900 mt-1">
              {new Date(bank.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
            </p>
          </div>
        </div>

        {isPending && (
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
            <button onClick={() => handleBankApprove(bank.bankId, bank.name)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 text-white font-bold rounded-[12px] hover:bg-emerald-700 transition-colors">
              <CheckCircle size={18} /> Approve
            </button>
            <button onClick={() => handleBankReject(bank.bankId, bank.name)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 text-white font-bold rounded-[12px] hover:bg-red-700 transition-colors">
              <XCircle size={18} /> Reject
            </button>
          </div>
        )}

        {!isPending && (
          <div className="pt-3 border-t border-blue-200 bg-blue-50 p-3 rounded-[12px]">
            <p className="text-xs text-blue-700 font-semibold flex items-center gap-2">
              <AlertCircle size={14} /> Application already processed
            </p>
          </div>
        )}
      </div>
    </SectionCard>
  );

  // KYC Card with user details
  const KycCard = ({ kyc, isPending }) => {
    const userInfo = usersMap[kyc.userId];

    return (
      <SectionCard>
        <div className="space-y-4">
          {/* Header with user name */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-black text-slate-900 mb-1">
                {userInfo?.fullName || `User #${kyc.userId}`}
              </h3>
            </div>
            <StatusBadge status={kyc.status} />
          </div>

          {/* User contact details */}
          {userInfo && (
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
              <div>
                <p className="text-xs text-slate-500 font-semibold flex items-center gap-2"><Mail size={14} /> Email</p>
                <p className="text-sm font-mono text-blue-600 mt-1">{userInfo.email || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold flex items-center gap-2"><FileText size={14} /> Phone</p>
                <p className="text-sm font-semibold text-slate-900 mt-1">{userInfo.phoneNumber || 'N/A'}</p>
              </div>
              {userInfo.gender && (
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Gender</p>
                  <p className="text-sm text-slate-900 mt-1">{userInfo.gender}</p>
                </div>
              )}
              <div>
                <p className="text-xs text-slate-500 font-semibold">Registered</p>
                <p className="text-sm text-slate-900 mt-1">
                  {userInfo.createdAT ? new Date(userInfo.createdAT).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}
                </p>
              </div>
            </div>
          )}

          {/* PAN Card details */}
          <div className="pt-3 border-t border-slate-100">
            <p className="text-xs text-slate-500 font-semibold flex items-center gap-2 mb-1"><CreditCard size={14} /> PAN Card Number</p>
            <p className="text-sm font-mono font-bold text-slate-900 tracking-wider">{kyc.documentNumber || 'N/A'}</p>
          </div>

          {/* Submission date */}
          <div className="pt-3 border-t border-slate-100">
            <p className="text-xs text-slate-500 font-semibold flex items-center gap-2 mb-1"><Calendar size={14} /> KYC Submitted</p>
            <p className="text-sm text-slate-900">
              {new Date(kyc.uploadedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Actions for pending */}
          {isPending && (
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
              <button onClick={() => handleKycApprove(kyc.userId, userInfo?.fullName)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 text-white font-bold rounded-[12px] hover:bg-emerald-700 transition-colors">
                <CheckCircle size={18} /> Approve
              </button>
              <button onClick={() => handleKycReject(kyc.userId, userInfo?.fullName)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 text-white font-bold rounded-[12px] hover:bg-red-700 transition-colors">
                <XCircle size={18} /> Reject
              </button>
            </div>
          )}

          {!isPending && (
            <div className="pt-3 border-t border-blue-200 bg-blue-50 p-3 rounded-[12px]">
              <p className="text-xs text-blue-700 font-semibold flex items-center gap-2">
                <AlertCircle size={14} /> Application already processed
              </p>
            </div>
          )}
        </div>
      </SectionCard>
    );
  };

  // ======== HELPERS ========

  const EmptyState = ({ icon: Icon, title, description }) => (
    <div className="flex flex-col items-center justify-center py-20">
      <Icon size={48} className="text-slate-400 mb-4" />
      <h3 className="text-xl font-black text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  );

  const LoadingState = () => (
    <div className="flex flex-col items-center justify-center py-20">
      <RefreshCw size={40} className="text-indigo-500 animate-spin mb-4" />
      <p className="text-slate-600 font-semibold">Loading applications...</p>
    </div>
  );

  const renderList = (items, CardComponent, isPending, idKey) => {
    if (loading) return <LoadingState />;
    if (items.length === 0) {
      return (
        <EmptyState
          icon={isPending ? CheckCircle : AlertCircle}
          title={isPending ? 'No Pending Applications' : 'No Applications'}
          description={isPending ? 'All applications have been reviewed' : 'Applications will appear here'}
        />
      );
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
        {items.map((item) => (
          <CardComponent key={item[idKey]} {...(idKey === 'bankId' ? { bank: item } : { kyc: item })} isPending={isPending} />
        ))}
      </div>
    );
  };

  // ======== CONFIRMATION MODAL ========

  const ConfirmationModal = ({ action }) => {
    if (!action) return null;
    const isReject = action.type === 'reject';
    const title = isReject ? 'Reject Application' : 'Approve Application';
    const isBank = action.applicationType === 'bank';

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-[24px] w-full max-w-md shadow-xl">
          <div className={`px-6 py-4 border-b border-slate-200 ${isReject ? 'bg-red-50' : 'bg-emerald-50'}`}>
            <h2 className={`text-lg font-black ${isReject ? 'text-red-700' : 'text-emerald-700'}`}>{title}</h2>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              Are you sure you want to {isReject ? 'reject' : 'approve'} this {isBank ? 'bank' : 'KYC'} application?
            </p>
            <div className="bg-slate-50 p-3 rounded-[12px] border border-slate-200">
              <p className="text-xs text-slate-500 font-semibold">{isBank ? 'Bank' : 'KYC'}</p>
              <p className="text-sm font-bold text-slate-900 mt-1">{action.name}</p>
            </div>
            {!isReject && isBank && (
              <p className="text-xs text-blue-600 bg-blue-50 p-3 rounded-[12px]">
                This bank will be activated and able to publish services
              </p>
            )}
          </div>
          <div className="flex gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
            <button onClick={() => setConfirmAction(null)} disabled={action.loading}
              className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-900 font-bold rounded-[12px] hover:bg-slate-50 disabled:opacity-50">
              Cancel
            </button>
            <button onClick={() => action.onConfirm()} disabled={action.loading}
              className={`flex-1 px-4 py-2.5 text-white font-bold rounded-[12px] disabled:opacity-50 flex items-center justify-center gap-2 ${isReject ? 'bg-red-600 hover:bg-red-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
              {action.loading ? (<><Loader2 size={16} className="animate-spin" /> Processing...</>) : (isReject ? 'Reject' : 'Approve')}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ======== RENDER ========

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Applications" description="Review and manage bank registration and user KYC applications" />
        <button onClick={loadAll}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-[12px] hover:bg-slate-50 transition-colors">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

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
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 font-bold text-sm rounded-t-[12px] transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>
              {tab.label} <span className="ml-2 font-black">({tab.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bank tabs */}
      {activeTab === 'bank-pending' && renderList(bankPending, BankCard, true, 'bankId')}
      {activeTab === 'bank-approved' && renderList(bankApproved, BankCard, false, 'bankId')}
      {activeTab === 'bank-rejected' && renderList(bankRejected, BankCard, false, 'bankId')}

      {/* KYC tabs */}
      {activeTab === 'kyc-pending' && renderList(kycPending, KycCard, true, 'kycId')}
      {activeTab === 'kyc-approved' && renderList(kycApproved, KycCard, false, 'kycId')}
      {activeTab === 'kyc-rejected' && renderList(kycRejected, KycCard, false, 'kycId')}

      <ConfirmationModal action={confirmAction} />
    </div>
  );
};

export default Applications;
