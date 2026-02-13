/**
 * Compare Services Page -- Real API
 * Lets user compare bank services side by side.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { RefreshCw, ChevronLeft, X, Plus, Percent, CreditCard, Award, FileText, Building2 } from 'lucide-react';
import { getAllBankServices } from '../../../services/api';

const CompareServicesPage = () => {
  const navigate = useNavigate();
  const [allServices, setAllServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState([]); // array of bankServiceId
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    setLoading(true);
    getAllBankServices()
      .then((data) => setAllServices(Array.isArray(data) ? data.filter(s => s.isActive) : []))
      .catch(() => setAllServices([]))
      .finally(() => setLoading(false));
  }, []);

  const selectedServices = selected.map(id => allServices.find(s => s.bankServiceId === id)).filter(Boolean);
  const availableToAdd = allServices.filter(s => !selected.includes(s.bankServiceId));

  const addService = (id) => {
    if (selected.length < 3) {
      setSelected([...selected, id]);
    }
    setShowPicker(false);
  };

  const removeService = (id) => {
    setSelected(selected.filter(s => s !== id));
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <button onClick={() => navigate('/marketplace')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition">
          <ChevronLeft size={16} /> Back to Marketplace
        </button>

        <div>
          <h1 className="text-3xl font-bold text-slate-900">Compare Services</h1>
          <p className="text-slate-500 mt-2">Select up to 3 services to compare side by side</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
        ) : allServices.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <Building2 size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No Services Available</h3>
          </div>
        ) : (
          <>
            {/* Selected cards + Add button */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {selectedServices.map((service) => (
                <div key={service.bankServiceId} className="bg-white rounded-2xl border border-indigo-200 p-6 space-y-4 relative">
                  <button onClick={() => removeService(service.bankServiceId)}
                    className="absolute top-3 right-3 p-1 rounded-full hover:bg-red-50 text-slate-400 hover:text-red-500 transition">
                    <X size={18} />
                  </button>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                    <p className="text-sm text-indigo-600 font-medium">{service.bankName}</p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500 flex items-center gap-1"><Percent size={12} /> Interest Rate</span>
                      <span className="font-bold text-slate-900">{service.interestRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 flex items-center gap-1"><CreditCard size={12} /> Min CIBIL</span>
                      <span className="font-bold text-slate-900">{service.minCibil}</span>
                    </div>
                    {service.perks && (
                      <div className="pt-2 border-t border-slate-100">
                        <p className="text-xs text-slate-500 font-semibold mb-1"><Award size={12} className="inline mr-1" />Perks</p>
                        <p className="text-slate-700 text-xs">{service.perks}</p>
                      </div>
                    )}
                    {service.terms && (
                      <div className="pt-2 border-t border-slate-100">
                        <p className="text-xs text-slate-500 font-semibold mb-1"><FileText size={12} className="inline mr-1" />Terms</p>
                        <p className="text-slate-700 text-xs">{service.terms}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {selected.length < 3 && (
                <button onClick={() => setShowPicker(true)}
                  className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 p-6 flex flex-col items-center justify-center gap-3 hover:border-indigo-400 hover:bg-indigo-50 transition min-h-[200px]">
                  <Plus size={32} className="text-slate-400" />
                  <p className="text-sm font-semibold text-slate-500">Add Service to Compare</p>
                </button>
              )}
            </div>

            {selected.length === 0 && (
              <p className="text-center text-slate-500 py-8">Click "Add Service" to start comparing.</p>
            )}

            {/* Picker Modal */}
            {showPicker && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl w-full max-w-lg max-h-[70vh] overflow-hidden shadow-2xl">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900">Select a Service</h2>
                    <button onClick={() => setShowPicker(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
                  </div>
                  <div className="overflow-y-auto max-h-[55vh] divide-y divide-slate-100">
                    {availableToAdd.length === 0 ? (
                      <p className="text-center text-slate-500 py-8">No more services to add.</p>
                    ) : (
                      availableToAdd.map((s) => (
                        <button key={s.bankServiceId} onClick={() => addService(s.bankServiceId)}
                          className="w-full px-6 py-4 text-left hover:bg-indigo-50 transition flex items-center justify-between">
                          <div>
                            <p className="font-bold text-slate-900">{s.title}</p>
                            <p className="text-sm text-indigo-600">{s.bankName} - {s.interestRate}%</p>
                          </div>
                          <Plus size={18} className="text-indigo-600" />
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default CompareServicesPage;
