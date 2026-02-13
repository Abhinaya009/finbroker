import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BankAppShell from '../../components/layout/BankAppShell';
import { createBankService, getServiceCategories, getServiceTypesByCategory } from '../../services/api';
import { ChevronLeft, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

const AddService = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [types, setTypes] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [form, setForm] = useState({ serviceTypeId: '', title: '', interestRate: '', minCibil: '', perks: '', terms: '' });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [loadingCats, setLoadingCats] = useState(true);

  // Load categories
  useEffect(() => {
    getServiceCategories()
      .then(setCategories)
      .catch(() => setCategories([]))
      .finally(() => setLoadingCats(false));
  }, []);

  // Load types when category changes
  useEffect(() => {
    if (!selectedCategoryId) { setTypes([]); return; }
    getServiceTypesByCategory(selectedCategoryId)
      .then(setTypes)
      .catch(() => setTypes([]));
  }, [selectedCategoryId]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!form.serviceTypeId || !form.title || !form.interestRate || !form.minCibil) {
      setMessage({ type: 'error', text: 'Service type, title, interest rate, and min CIBIL are required' });
      return;
    }

    setSubmitting(true);
    try {
      await createBankService({
        serviceTypeId: Number(form.serviceTypeId),
        title: form.title,
        interestRate: Number(form.interestRate),
        minCibil: Number(form.minCibil),
        perks: form.perks,
        terms: form.terms,
      });
      setMessage({ type: 'success', text: 'Service created successfully!' });
      setTimeout(() => navigate('/services'), 1500);
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to create service' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <BankAppShell>
      <div className="max-w-2xl mx-auto space-y-6">
        <button onClick={() => navigate('/services')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition">
          <ChevronLeft size={16} /> Back to Services
        </button>

        <h1 className="text-3xl font-bold text-slate-900">Add New Service</h1>

        {message && (
          <div className={`flex items-center gap-2 p-4 rounded-xl text-sm font-semibold ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
            {message.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
            {message.text}
          </div>
        )}

        {loadingCats ? (
          <div className="flex justify-center py-12"><RefreshCw size={32} className="text-indigo-500 animate-spin" /></div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6">
            {/* Category + Type Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Category</label>
                <select value={selectedCategoryId} onChange={(e) => { setSelectedCategoryId(e.target.value); setForm({ ...form, serviceTypeId: '' }); }}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c.categoryId} value={c.categoryId}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Service Type</label>
                <select name="serviceTypeId" value={form.serviceTypeId} onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                  disabled={!selectedCategoryId}>
                  <option value="">{selectedCategoryId ? 'Select type' : 'Select category first'}</option>
                  {types.map(t => <option key={t.serviceTypeId} value={t.serviceTypeId}>{t.name}</option>)}
                </select>
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Service Title</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Personal Loan - Low Interest"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            {/* Rate + CIBIL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Interest Rate (%)</label>
                <input name="interestRate" type="number" step="0.1" value={form.interestRate} onChange={handleChange} placeholder="e.g. 8.5"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Min CIBIL Score</label>
                <input name="minCibil" type="number" value={form.minCibil} onChange={handleChange} placeholder="e.g. 700"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>

            {/* Perks */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Perks</label>
              <textarea name="perks" value={form.perks} onChange={handleChange} rows="2" placeholder="e.g. No processing fee, Quick approval"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            {/* Terms */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Terms & Conditions</label>
              <textarea name="terms" value={form.terms} onChange={handleChange} rows="2" placeholder="e.g. Min tenure 1 year, Max tenure 5 years"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <button type="submit" disabled={submitting}
              className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 flex items-center justify-center gap-2">
              {submitting ? <><RefreshCw size={16} className="animate-spin" /> Creating...</> : 'Create Service'}
            </button>
          </form>
        )}
      </div>
    </BankAppShell>
  );
};

export default AddService;
