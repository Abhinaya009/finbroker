import { useState, useEffect } from 'react';
import BankAppShell from '../../components/layout/BankAppShell';
import { getBankComplaints, respondToComplaint, getMyServices } from '../../services/api';
import {
  RefreshCw, CheckCircle, Clock, MessageSquare, Mail, User, Send, X, AlertCircle,
} from 'lucide-react';

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [respondingId, setRespondingId] = useState(null);
  const [responseText, setResponseText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [servicesMap, setServicesMap] = useState({});

  const load = async () => {
    setLoading(true);
    try {
      const [comps, services] = await Promise.all([
        getBankComplaints().catch(() => []),
        getMyServices().catch(() => []),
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

  const handleRespond = async (complaintId) => {
    if (!responseText.trim()) {
      setMessage({ type: 'error', text: 'Response cannot be empty' });
      return;
    }
    setSubmitting(true);
    try {
      await respondToComplaint(complaintId, responseText.trim());
      setMessage({ type: 'success', text: 'Response submitted' });
      setRespondingId(null);
      setResponseText('');
      load();
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to respond' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const filtered = filter === 'ALL' ? complaints : complaints.filter(c => c.status === filter);

  return (
    <BankAppShell>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Complaints</h1>
            <p className="text-slate-500 mt-1">User complaints for your services</p>
          </div>
          <button onClick={load} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition">
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {message && (
          <div className={`flex items-center gap-2 p-4 rounded-xl text-sm font-semibold ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
            {message.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
            {message.text}
          </div>
        )}

        <div className="flex gap-2 flex-wrap">
          {['ALL', 'Open', 'Resolved'].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-bold rounded-xl transition-all ${filter === f ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              {f} ({f === 'ALL' ? complaints.length : complaints.filter(c => c.status === f).length})
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <MessageSquare size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No Complaints</h3>
            <p className="text-slate-500">{filter === 'ALL' ? 'No complaints received yet.' : `No ${filter.toLowerCase()} complaints.`}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((c) => (
              <div key={c.complaintId} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 mb-2">{c.category}</span>
                    <h3 className="text-base font-bold text-slate-900">{c.userFullName}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Mail size={12} /> {c.userEmail}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {c.status === 'Resolved' ? <CheckCircle size={14} /> : <Clock size={14} />}
                    {c.status}
                  </span>
                </div>

                <p className="text-sm text-slate-700">{c.description}</p>
                <p className="text-xs text-slate-400">{c.serviceName || servicesMap[c.bankServiceId] || `Service #${c.bankServiceId}`} -- {new Date(c.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

                {/* Already responded */}
                {c.bankResponse && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                    <p className="text-xs font-bold text-emerald-700 mb-1">Your Response</p>
                    <p className="text-sm text-emerald-900">{c.bankResponse}</p>
                  </div>
                )}

                {/* Respond button (only if not responded yet) */}
                {!c.bankResponse && c.status === 'Open' && (
                  respondingId === c.complaintId ? (
                    <div className="space-y-3 pt-3 border-t border-slate-100">
                      <textarea value={responseText} onChange={(e) => setResponseText(e.target.value)}
                        rows="3" placeholder="Write your response..."
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                      <div className="flex gap-2">
                        <button onClick={() => handleRespond(c.complaintId)} disabled={submitting}
                          className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition disabled:opacity-50">
                          {submitting ? <RefreshCw size={14} className="animate-spin" /> : <Send size={14} />} Submit
                        </button>
                        <button onClick={() => { setRespondingId(null); setResponseText(''); }}
                          className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition">
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button onClick={() => setRespondingId(c.complaintId)}
                      className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 font-semibold rounded-xl hover:bg-indigo-100 transition text-sm">
                      <MessageSquare size={14} /> Respond
                    </button>
                  )
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </BankAppShell>
  );
};

export default Complaints;
