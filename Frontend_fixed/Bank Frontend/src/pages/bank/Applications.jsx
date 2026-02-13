import { useState, useEffect } from 'react';
import BankAppShell from '../../components/layout/BankAppShell';
import {
  getBankApplications, updateApplicationStatus,
  getUserProfile, getUserFinancial, getUserKyc, getUserCreditScore,
  getMyServices,
} from '../../services/api';
import {
  RefreshCw, CheckCircle, XCircle, Clock, Users, Loader2, Mail, Phone,
  X, User, Briefcase, IndianRupee, ShieldCheck, FileText, Calendar, ChevronRight,
} from 'lucide-react';

const STATUS_CONFIG = {
  Submitted: { label: 'Submitted', icon: Clock, color: 'bg-amber-100 text-amber-700' },
  Approved: { label: 'Approved', icon: CheckCircle, color: 'bg-emerald-100 text-emerald-700' },
  Rejected: { label: 'Rejected', icon: XCircle, color: 'bg-red-100 text-red-700' },
};

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [processingId, setProcessingId] = useState(null);
  const [message, setMessage] = useState(null);

  // Detail drawer state
  const [selectedApp, setSelectedApp] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [userFinancial, setUserFinancial] = useState(null);
  const [userKyc, setUserKyc] = useState(null);
  const [userCibil, setUserCibil] = useState(null);

  // Service name lookup
  const [servicesMap, setServicesMap] = useState({});

  const load = async () => {
    setLoading(true);
    try {
      const [apps, services] = await Promise.all([
        getBankApplications().catch(() => []),
        getMyServices().catch(() => []),
      ]);
      setApplications(Array.isArray(apps) ? apps : []);
      const map = {};
      if (Array.isArray(services)) {
        services.forEach((s) => { map[s.bankServiceId] = s.title; });
      }
      setServicesMap(map);
    } catch {
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleUpdateStatus = async (applicationId, status) => {
    setProcessingId(applicationId);
    setMessage(null);
    try {
      await updateApplicationStatus(applicationId, status);
      setMessage({ type: 'success', text: `Application ${status.toLowerCase()} successfully` });
      load();
      if (selectedApp?.applicationId === applicationId) {
        setSelectedApp({ ...selectedApp, serviceStatus: status });
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to update status' });
    } finally {
      setProcessingId(null);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const openDetail = async (app) => {
    setSelectedApp(app);
    setDetailLoading(true);
    setUserProfile(null);
    setUserFinancial(null);
    setUserKyc(null);
    setUserCibil(null);

    const safe = async (fn) => { try { return await fn(); } catch { return null; } };
    const [profile, financial, kyc, cibil] = await Promise.all([
      safe(() => getUserProfile(app.userId)),
      safe(() => getUserFinancial(app.userId)),
      safe(() => getUserKyc(app.userId)),
      safe(() => getUserCreditScore(app.userId)),
    ]);
    setUserProfile(profile);
    setUserFinancial(financial);
    setUserKyc(kyc);
    setUserCibil(cibil);
    setDetailLoading(false);
  };

  const closeDetail = () => {
    setSelectedApp(null);
  };

  const filtered = filter === 'ALL' ? applications : applications.filter(a => a.serviceStatus === filter);

  return (
    <BankAppShell>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Applications</h1>
            <p className="text-slate-500 mt-1">Service applications from users</p>
          </div>
          <button onClick={load}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition">
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {message && (
          <div className={`p-4 rounded-xl text-sm font-semibold ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
            {message.text}
          </div>
        )}

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap">
          {['ALL', 'Submitted', 'Approved', 'Rejected'].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-bold rounded-xl transition-all ${filter === f ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              {f} ({f === 'ALL' ? applications.length : applications.filter(a => a.serviceStatus === f).length})
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <Users size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No Applications</h3>
            <p className="text-slate-500">{filter === 'ALL' ? 'No users have applied yet.' : `No ${filter.toLowerCase()} applications.`}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((app) => {
              const cfg = STATUS_CONFIG[app.serviceStatus] || STATUS_CONFIG.Submitted;
              const StatusIcon = cfg.icon;
              const isProcessing = processingId === app.applicationId;

              return (
                <div key={app.applicationId}
                  onClick={() => openDetail(app)}
                  className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between md:justify-start gap-3">
                        <h3 className="text-lg font-bold text-slate-900">{app.userFullName}</h3>
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${cfg.color}`}>
                          <StatusIcon size={14} /> {cfg.label}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><Mail size={14} /> {app.userEmail}</span>
                        <span className="flex items-center gap-1"><Phone size={14} /> {app.userPhoneNumber}</span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                        <span>{servicesMap[app.bankServiceId] || `Service #${app.bankServiceId}`}</span>
                        <span>Applied: {new Date(app.appliedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      {app.serviceStatus === 'Submitted' && (
                        <>
                          <button
                            onClick={(e) => { e.stopPropagation(); handleUpdateStatus(app.applicationId, 'Approved'); }}
                            disabled={isProcessing}
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition disabled:opacity-50 text-sm">
                            {isProcessing ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle size={14} />} Approve
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); handleUpdateStatus(app.applicationId, 'Rejected'); }}
                            disabled={isProcessing}
                            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition disabled:opacity-50 text-sm">
                            {isProcessing ? <Loader2 size={14} className="animate-spin" /> : <XCircle size={14} />} Reject
                          </button>
                        </>
                      )}
                      <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-500 transition" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ===== DETAIL DRAWER ===== */}
      {selectedApp && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" onClick={closeDetail} />

          {/* Drawer */}
          <div className="fixed right-0 top-0 h-full w-full md:w-[550px] bg-white shadow-2xl z-50 overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-5 z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedApp.userFullName}</h2>
                  <p className="text-sm text-slate-500 mt-1">Application #{selectedApp.applicationId}</p>
                </div>
                <button onClick={closeDetail} className="p-2 hover:bg-slate-100 rounded-lg transition"><X size={20} className="text-slate-500" /></button>
              </div>

              {/* Status + Actions */}
              <div className="flex items-center gap-3 mt-4">
                {(() => {
                  const cfg = STATUS_CONFIG[selectedApp.serviceStatus] || STATUS_CONFIG.Submitted;
                  const StatusIcon = cfg.icon;
                  return (
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold ${cfg.color}`}>
                      <StatusIcon size={16} /> {cfg.label}
                    </span>
                  );
                })()}
                {selectedApp.serviceStatus === 'Submitted' && (
                  <div className="flex gap-2 ml-auto">
                    <button onClick={() => handleUpdateStatus(selectedApp.applicationId, 'Approved')}
                      disabled={processingId === selectedApp.applicationId}
                      className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-lg text-sm hover:bg-emerald-700 transition disabled:opacity-50">
                      Approve
                    </button>
                    <button onClick={() => handleUpdateStatus(selectedApp.applicationId, 'Rejected')}
                      disabled={processingId === selectedApp.applicationId}
                      className="px-4 py-2 bg-red-600 text-white font-bold rounded-lg text-sm hover:bg-red-700 transition disabled:opacity-50">
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {detailLoading ? (
                <div className="flex justify-center py-16"><RefreshCw size={32} className="text-indigo-500 animate-spin" /></div>
              ) : (
                <>
                  {/* Application Info */}
                  <Section title="Application Details" icon={<FileText size={16} />}>
                    <InfoRow label="Service" value={servicesMap[selectedApp.bankServiceId] || `Service #${selectedApp.bankServiceId}`} />
                    <InfoRow label="Applied On" value={new Date(selectedApp.appliedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} />
                    {selectedApp.approvedAt && (
                      <InfoRow label="Action Date" value={new Date(selectedApp.approvedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} />
                    )}
                  </Section>

                  {/* Contact Info (from application snapshot) */}
                  <Section title="Contact Information" icon={<User size={16} />}>
                    <InfoRow label="Full Name" value={selectedApp.userFullName} />
                    <InfoRow label="Email" value={selectedApp.userEmail} mono />
                    <InfoRow label="Phone" value={selectedApp.userPhoneNumber} />
                  </Section>

                  {/* User Profile (from API) */}
                  {userProfile && (
                    <Section title="User Profile" icon={<User size={16} />}>
                      <InfoRow label="Gender" value={userProfile.gender || 'Not set'} />
                      <InfoRow label="Account Status" value={userProfile.isActive ? 'Active' : 'Inactive'} badge={userProfile.isActive ? 'green' : 'red'} />
                      <InfoRow label="Registered" value={new Date(userProfile.createdAT).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} />
                    </Section>
                  )}

                  {/* Financial Profile */}
                  <Section title="Financial Profile" icon={<IndianRupee size={16} />}>
                    {userFinancial ? (
                      <>
                        <InfoRow label="Annual Income" value={`₹${Number(userFinancial.annualIncome).toLocaleString('en-IN')}`} />
                        <InfoRow label="Occupation" value={userFinancial.currentOccupation || 'Not set'} />
                      </>
                    ) : (
                      <p className="text-sm text-slate-400 py-3">Financial profile not available</p>
                    )}
                  </Section>

                  {/* KYC Details */}
                  <Section title="KYC Verification" icon={<ShieldCheck size={16} />}>
                    {userKyc ? (
                      <>
                        <InfoRow label="Document Type" value={userKyc.documentType || 'N/A'} />
                        <InfoRow label="Document Number" value={userKyc.documentNumber || 'N/A'} mono />
                        <InfoRow label="KYC Status" value={userKyc.status}
                          badge={userKyc.status === 'Approved' ? 'green' : userKyc.status === 'Rejected' ? 'red' : 'amber'} />
                        <InfoRow label="Submitted On" value={new Date(userKyc.uploadedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} />
                        {userCibil ? (
                          <InfoRow label="CIBIL Score" value={String(userCibil.score)}
                            badge={userCibil.score >= 750 ? 'green' : userCibil.score >= 650 ? 'amber' : 'red'} />
                        ) : (
                          <InfoRow label="CIBIL Score" value="Not available" />
                        )}
                      </>
                    ) : (
                      <p className="text-sm text-slate-400 py-3">KYC not submitted</p>
                    )}
                  </Section>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </BankAppShell>
  );
};

// Reusable section component
const Section = ({ title, icon, children }) => (
  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
    <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4 flex items-center gap-2">
      {icon} {title}
    </h3>
    <div className="space-y-3">{children}</div>
  </div>
);

// Reusable info row
const InfoRow = ({ label, value, mono, badge }) => (
  <div className="flex items-center justify-between text-sm">
    <span className="text-slate-500 font-medium">{label}</span>
    {badge ? (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
        badge === 'green' ? 'bg-emerald-100 text-emerald-700' :
        badge === 'red' ? 'bg-red-100 text-red-700' :
        'bg-amber-100 text-amber-700'
      }`}>{value}</span>
    ) : (
      <span className={`font-bold text-slate-900 ${mono ? 'font-mono text-xs' : ''}`}>{value}</span>
    )}
  </div>
);

export default Applications;
