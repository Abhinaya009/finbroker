/**
 * My Services Page -- Real API
 * Shows all user's service applications from GET /api/service-applications/my
 */

import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { RefreshCw, AlertCircle, CheckCircle, Clock, XCircle, CreditCard } from 'lucide-react';
import { getMyApplications, getAllBankServices } from '../../../services/api';

const STATUS_CONFIG = {
  Submitted: { label: 'Submitted', icon: Clock, color: 'bg-amber-100 text-amber-700 border-amber-200' },
  Approved: { label: 'Approved', icon: CheckCircle, color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  Rejected: { label: 'Rejected', icon: XCircle, color: 'bg-red-100 text-red-700 border-red-200' },
};

const MyServicesPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [servicesMap, setServicesMap] = useState({});

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [apps, services] = await Promise.all([
        getMyApplications().catch(() => []),
        getAllBankServices().catch(() => []),
      ]);
      setApplications(Array.isArray(apps) ? apps : []);
      const map = {};
      if (Array.isArray(services)) {
        services.forEach((s) => { map[s.bankServiceId] = { title: s.title, bankName: s.bankName }; });
      }
      setServicesMap(map);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = filter === 'ALL' ? applications : applications.filter(a => a.serviceStatus === filter);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Services</h1>
            <p className="text-slate-500 mt-2">Your service applications and their status</p>
          </div>
          <button onClick={load}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition">
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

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
        ) : error ? (
          <div className="flex flex-col items-center py-20">
            <AlertCircle size={48} className="text-red-500 mb-4" />
            <p className="text-slate-600">{error}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <CreditCard size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No Applications</h3>
            <p className="text-slate-500">
              {filter === 'ALL' ? "You haven't applied for any services yet." : `No ${filter.toLowerCase()} applications.`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((app) => {
              const statusCfg = STATUS_CONFIG[app.serviceStatus] || STATUS_CONFIG.Submitted;
              const StatusIcon = statusCfg.icon;
              return (
                <div key={app.applicationId} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-indigo-600 font-bold">{servicesMap[app.bankServiceId]?.title || `Service #${app.bankServiceId}`}</p>
                      <p className="text-xs text-slate-500 mt-1">{servicesMap[app.bankServiceId]?.bankName || `Bank #${app.bankId}`}</p>
                    </div>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusCfg.color}`}>
                      <StatusIcon size={14} />
                      {statusCfg.label}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-sm">
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">Applied On</p>
                      <p className="text-slate-900 font-medium">
                        {new Date(app.appliedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                    {app.approvedAt && (
                      <div>
                        <p className="text-xs text-slate-500 font-semibold">Action Date</p>
                        <p className="text-slate-900 font-medium">
                          {new Date(app.approvedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default MyServicesPage;
