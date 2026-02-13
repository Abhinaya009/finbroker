import React, { useState, useEffect } from 'react';
import { PageHeader, SectionCard } from '../components/common';
import { fetchAllComplaints, fetchAllBankServices } from '../services/api';
import {
  RefreshCw, MessageSquare, CheckCircle, Clock, Mail, Calendar, AlertCircle,
} from 'lucide-react';

const ComplaintsPage = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [servicesMap, setServicesMap] = useState({});

  const load = async () => {
    setLoading(true);
    try {
      const [comps, services] = await Promise.all([
        fetchAllComplaints().catch(() => []),
        fetchAllBankServices().catch(() => []),
      ]);
      setComplaints(Array.isArray(comps) ? comps : []);
      const map = {};
      if (Array.isArray(services)) {
        services.forEach((s) => { map[s.bankServiceId] = s.title; });
      }
      setServicesMap(map);
    } catch {
      setComplaints([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = filter === 'ALL' ? complaints : complaints.filter(c => c.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Complaints" description="All user complaints across the platform (read-only)" />
        <button onClick={load}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-[12px] hover:bg-slate-50 transition-colors">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {['ALL', 'Open', 'Resolved'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 text-sm font-bold rounded-[12px] transition-all ${filter === f ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
            {f} ({f === 'ALL' ? complaints.length : complaints.filter(c => c.status === f).length})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <RefreshCw size={40} className="text-indigo-500 animate-spin mb-4" />
          <p className="text-slate-600 font-semibold">Loading complaints...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <MessageSquare size={48} className="text-slate-400 mb-4" />
          <h3 className="text-xl font-black text-slate-900 mb-2">No Complaints</h3>
          <p className="text-slate-600">{filter === 'ALL' ? 'No complaints have been raised yet.' : `No ${filter.toLowerCase()} complaints.`}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
          {filtered.map((c) => (
            <SectionCard key={c.complaintId}>
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 mb-2">{c.category}</span>
                    <h3 className="text-lg font-black text-slate-900">{c.userFullName}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Mail size={12} /> {c.userEmail}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {c.status === 'Resolved' ? <CheckCircle size={14} /> : <Clock size={14} />}
                    {c.status}
                  </span>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">Bank</p>
                    <p className="text-sm font-semibold text-slate-900 mt-1">{c.bankName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">Service</p>
                    <p className="text-sm font-semibold text-slate-900 mt-1">{c.serviceName || servicesMap[c.bankServiceId] || `Service #${c.bankServiceId}`}</p>
                  </div>
                </div>

                {/* Description */}
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold mb-1">Description</p>
                  <p className="text-sm text-slate-700">{c.description}</p>
                </div>

                {/* Date */}
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold flex items-center gap-1 mb-1"><Calendar size={12} /> Raised</p>
                  <p className="text-sm text-slate-900">
                    {new Date(c.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>

                {/* Bank Response */}
                {c.bankResponse && (
                  <div className="pt-3 border-t border-emerald-200 bg-emerald-50 p-3 rounded-[12px]">
                    <p className="text-xs text-emerald-700 font-semibold mb-1">Bank Response</p>
                    <p className="text-sm text-emerald-900">{c.bankResponse}</p>
                    {c.respondedAt && (
                      <p className="text-xs text-emerald-600 mt-2">
                        Responded on {new Date(c.respondedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    )}
                  </div>
                )}

                {/* No response yet indicator */}
                {!c.bankResponse && (
                  <div className="pt-3 border-t border-amber-200 bg-amber-50 p-3 rounded-[12px]">
                    <p className="text-xs text-amber-700 font-semibold flex items-center gap-2">
                      <AlertCircle size={14} /> Awaiting bank response
                    </p>
                  </div>
                )}
              </div>
            </SectionCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintsPage;
