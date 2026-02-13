import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BankAppShell from '../../components/layout/BankAppShell';
import { getMyServices, updateBankService, deleteBankService } from '../../services/api';
import {
  Plus, RefreshCw, CreditCard, Percent, Award, Tag, Edit, Trash2, X, Check, AlertCircle,
} from 'lucide-react';

const Services = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  // Edit modal state
  const [editService, setEditService] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [editLoading, setEditLoading] = useState(false);

  // Delete confirm state
  const [deleteId, setDeleteId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const load = () => {
    setLoading(true);
    getMyServices()
      .then((data) => setServices(Array.isArray(data) ? data : []))
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const showMsg = (text, type = 'success') => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4000);
  };

  // Edit handlers
  const openEdit = (svc) => {
    setEditService(svc);
    setEditForm({
      title: svc.title,
      interestRate: svc.interestRate,
      minCibil: svc.minCibil,
      perks: svc.perks,
      terms: svc.terms,
      isActive: svc.isActive,
    });
  };

  const handleEditSave = async () => {
    setEditLoading(true);
    try {
      await updateBankService(editService.bankServiceId, {
        title: editForm.title,
        interestRate: Number(editForm.interestRate),
        minCibil: Number(editForm.minCibil),
        perks: editForm.perks,
        terms: editForm.terms,
        isActive: editForm.isActive,
        serviceTypeId: editService.serviceTypeId,
      });
      showMsg('Service updated. New users will see updated details.');
      setEditService(null);
      load();
    } catch (err) {
      showMsg(err.message || 'Failed to update', 'error');
    } finally {
      setEditLoading(false);
    }
  };

  // Delete handlers
  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteBankService(deleteId);
      showMsg('Service deleted. Existing applicants retain their previous terms.');
      setDeleteId(null);
      load();
    } catch (err) {
      showMsg(err.message || 'Failed to delete', 'error');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <BankAppShell>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Services</h1>
            <p className="text-slate-500 mt-1">{services.length} service{services.length !== 1 ? 's' : ''} published</p>
          </div>
          <div className="flex gap-3">
            <button onClick={load}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition">
              <RefreshCw size={16} /> Refresh
            </button>
            <button onClick={() => navigate('/services/new')}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition">
              <Plus size={16} /> Add Service
            </button>
          </div>
        </div>

        {message && (
          <div className={`p-4 rounded-xl text-sm font-semibold ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
            {message.text}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
        ) : services.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <CreditCard size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Services Yet</h3>
            <p className="text-slate-500 mb-6">Create your first financial service offering</p>
            <button onClick={() => navigate('/services/new')}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition">
              <Plus size={16} /> Add Service
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div key={svc.bankServiceId} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-shadow space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{svc.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">Service #{svc.bankServiceId}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${svc.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {svc.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500 flex items-center gap-1"><Percent size={12} /> Interest Rate</p>
                    <p className="text-base font-bold text-slate-900">{svc.interestRate}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 flex items-center gap-1"><Tag size={12} /> Min CIBIL</p>
                    <p className="text-base font-bold text-slate-900">{svc.minCibil}</p>
                  </div>
                </div>

                {svc.perks && (
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500 flex items-center gap-1 mb-1"><Award size={12} /> Perks</p>
                    <p className="text-sm text-slate-700">{svc.perks}</p>
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex gap-2 pt-3 border-t border-slate-100">
                  <button onClick={() => openEdit(svc)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-indigo-50 text-indigo-700 font-semibold rounded-xl hover:bg-indigo-100 transition text-sm">
                    <Edit size={14} /> Edit
                  </button>
                  <button onClick={() => setDeleteId(svc.bankServiceId)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-700 font-semibold rounded-xl hover:bg-red-100 transition text-sm">
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ===== EDIT MODAL ===== */}
      {editService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Edit Service</h2>
              <button onClick={() => setEditService(null)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-5">
              <p className="text-xs text-amber-600 bg-amber-50 p-3 rounded-xl border border-amber-200">
                Changes will only be visible to new applicants. Existing users retain previous terms.
              </p>

              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Title</label>
                <input value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Interest Rate (%)</label>
                  <input type="number" step="0.1" value={editForm.interestRate} onChange={(e) => setEditForm({ ...editForm, interestRate: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Min CIBIL</label>
                  <input type="number" value={editForm.minCibil} onChange={(e) => setEditForm({ ...editForm, minCibil: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Perks</label>
                <textarea value={editForm.perks} onChange={(e) => setEditForm({ ...editForm, perks: e.target.value })} rows="2"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Terms</label>
                <textarea value={editForm.terms} onChange={(e) => setEditForm({ ...editForm, terms: e.target.value })} rows="2"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-slate-700">Active</label>
                <button onClick={() => setEditForm({ ...editForm, isActive: !editForm.isActive })}
                  className={`w-12 h-6 rounded-full transition-colors ${editForm.isActive ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                  <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${editForm.isActive ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
                <span className="text-sm text-slate-500">{editForm.isActive ? 'Active' : 'Inactive'}</span>
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
              <button onClick={() => setEditService(null)}
                className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-900 font-bold rounded-xl hover:bg-slate-50">Cancel</button>
              <button onClick={handleEditSave} disabled={editLoading}
                className="flex-1 px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2">
                {editLoading ? <RefreshCw size={16} className="animate-spin" /> : <Check size={16} />}
                {editLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== DELETE CONFIRM MODAL ===== */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-200 bg-red-50">
              <h2 className="text-lg font-bold text-red-700">Delete Service</h2>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-600">Are you sure you want to delete this service? This action cannot be undone.</p>
              <p className="text-xs text-amber-600 bg-amber-50 p-3 rounded-xl border border-amber-200">
                Existing applicants will retain their application records with previous service details.
              </p>
            </div>
            <div className="flex gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
              <button onClick={() => setDeleteId(null)}
                className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-900 font-bold rounded-xl hover:bg-slate-50">Cancel</button>
              <button onClick={handleDelete} disabled={deleteLoading}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 disabled:opacity-50 flex items-center justify-center gap-2">
                {deleteLoading ? <RefreshCw size={16} className="animate-spin" /> : <Trash2 size={16} />}
                {deleteLoading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </BankAppShell>
  );
};

export default Services;
