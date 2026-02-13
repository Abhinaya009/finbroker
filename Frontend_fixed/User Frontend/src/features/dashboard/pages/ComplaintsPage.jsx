/**
 * Complaints Page -- User can raise + view complaints
 */

import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { raiseComplaint, getMyComplaints, getMyApplications, getAllBankServices } from '../../../services/api';
import {
  RefreshCw, AlertCircle, CheckCircle, Clock, MessageSquare, Plus, X, Send,
} from 'lucide-react';

const CATEGORIES = [
  'Service Delay',
  'Wrong Charges',
  'Poor Customer Support',
  'Technical Issue',
  'Other',
];

const ComplaintsPage = () => {
  const [complaints, setComplaints] = useState([]);
  const [activeServices, setActiveServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  // Form state
  const [selectedService, setSelectedService] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  // Bank services lookup: bankServiceId -> { title, bankName }
  const [servicesMap, setServicesMap] = useState({});

  const load = async () => {
    setLoading(true);
    const safe = async (fn) => { try { return await fn(); } catch { return []; } };
    const [comps, apps, allServices] = await Promise.all([
      safe(getMyComplaints),
      safe(getMyApplications),
      safe(getAllBankServices),
    ]);
    setComplaints(Array.isArray(comps) ? comps : []);
    // Only approved services can have complaints
    setActiveServices(Array.isArray(apps) ? apps.filter(a => a.serviceStatus === 'Approved') : []);

    // Build lookup
    const map = {};
    if (Array.isArray(allServices)) {
      allServices.forEach((s) => { map[s.bankServiceId] = { title: s.title, bankName: s.bankName }; });
    }
    setServicesMap(map);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    if (!selectedService || !category || !description.trim()) {
      setMessage({ type: 'error', text: 'All fields are required' });
      return;
    }

    const svc = activeServices.find(a => String(a.bankServiceId) === selectedService);
    if (!svc) { setMessage({ type: 'error', text: 'Invalid service selected' }); return; }

    const svcInfo = servicesMap[svc.bankServiceId] || {};

    setSubmitting(true);
    try {
      await raiseComplaint({
        bankServiceId: svc.bankServiceId,
        serviceName: svcInfo.title || `Service #${svc.bankServiceId}`,
        bankId: svc.bankId,
        bankName: svcInfo.bankName || `Bank #${svc.bankId}`,
        category,
        description: description.trim(),
      });
      setMessage({ type: 'success', text: 'Complaint raised successfully!' });
      setShowForm(false);
      setSelectedService('');
      setCategory('');
      setDescription('');
      load();
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to raise complaint' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setMessage(null), 5000);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Complaints</h1>
            <p className="text-slate-500 mt-1">Raise and track complaints for your active services</p>
          </div>
          <div className="flex gap-3">
            <button onClick={load} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition">
              <RefreshCw size={16} /> Refresh
            </button>
            <button onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition">
              <Plus size={16} /> Raise Complaint
            </button>
          </div>
        </div>

        {message && (
          <div className={`flex items-center gap-2 p-4 rounded-xl text-sm font-semibold ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
            {message.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
            {message.text}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
        ) : complaints.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <MessageSquare size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No Complaints</h3>
            <p className="text-slate-500">You haven't raised any complaints yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {complaints.map((c) => (
              <div key={c.complaintId} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{c.category}</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {c.bankName} -- {c.serviceName || servicesMap[c.bankServiceId]?.title || `Service #${c.bankServiceId}`}
                    </p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {c.status === 'Resolved' ? <CheckCircle size={14} /> : <Clock size={14} />}
                    {c.status}
                  </span>
                </div>

                <p className="text-sm text-slate-700">{c.description}</p>

                <p className="text-xs text-slate-400">
                  Raised on {new Date(c.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>

                {c.bankResponse && (
                  <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
                    <p className="text-xs font-bold text-indigo-700 mb-1">Bank Response</p>
                    <p className="text-sm text-indigo-900">{c.bankResponse}</p>
                    {c.respondedAt && (
                      <p className="text-xs text-indigo-500 mt-2">
                        Responded on {new Date(c.respondedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Raise Complaint Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Raise a Complaint</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Service</label>
                <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  <option value="">Select an active service</option>
                  {activeServices.map((svc) => {
                    const info = servicesMap[svc.bankServiceId] || {};
                    return (
                      <option key={svc.applicationId} value={String(svc.bankServiceId)}>
                        {info.title || `Service #${svc.bankServiceId}`} -- {info.bankName || `Bank #${svc.bankId}`}
                      </option>
                    );
                  })}
                </select>
                {activeServices.length === 0 && (
                  <p className="text-xs text-amber-600 mt-1">No active services. Get a service approved first.</p>
                )}
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  <option value="">Select category</option>
                  {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)}
                  rows="4" placeholder="Describe your issue in detail..."
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              <button type="submit" disabled={submitting}
                className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2">
                {submitting ? <><RefreshCw size={16} className="animate-spin" /> Submitting...</> : <><Send size={16} /> Submit Complaint</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ComplaintsPage;
