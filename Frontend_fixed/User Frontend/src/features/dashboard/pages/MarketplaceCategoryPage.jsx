/**
 * Marketplace Category Page -- Public
 * Shows service types within a category.
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { Tag, ChevronRight, ChevronLeft, RefreshCw, AlertCircle } from 'lucide-react';
import { getServiceTypesByCategory, getAllBankServices } from '../../../services/api';

const MarketplaceCategoryPage = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isLoggedIn = !!user;
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const [allTypes, allServices] = await Promise.all([
          getServiceTypesByCategory(categoryId),
          getAllBankServices(),
        ]);
        const typeServiceCount = {};
        allServices.forEach((svc) => {
          if (!svc.isActive) return;
          typeServiceCount[svc.serviceTypeId] = (typeServiceCount[svc.serviceTypeId] || 0) + 1;
        });
        setTypes(
          allTypes.filter((t) => (typeServiceCount[t.serviceTypeId] || 0) > 0)
            .map((t) => ({ ...t, serviceCount: typeServiceCount[t.serviceTypeId] || 0 }))
        );
      } catch (err) {
        setError(err.message || 'Failed to load');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [categoryId]);

  const content = (
    <div className="space-y-8">
      <button onClick={() => navigate('/marketplace')}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition">
        <ChevronLeft size={16} /> Back to Marketplace
      </button>

      <div>
        <h1 className="text-3xl font-bold text-slate-900">Service Types</h1>
        <p className="text-slate-500 mt-2">Select a type to view available bank offerings</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
      ) : error ? (
        <div className="flex flex-col items-center py-20">
          <AlertCircle size={48} className="text-red-500 mb-4" />
          <p className="text-slate-600">{error}</p>
        </div>
      ) : types.length === 0 ? (
        <div className="flex flex-col items-center py-20">
          <Tag size={48} className="text-slate-400 mb-4" />
          <h3 className="text-xl font-bold text-slate-900">No Service Types</h3>
          <p className="text-slate-500">No banks are offering services in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {types.map((type) => (
            <button key={type.serviceTypeId} onClick={() => navigate(`/marketplace/${categoryId}/${type.serviceTypeId}`)}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-indigo-400 hover:shadow-lg transition-all text-left group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Tag size={24} className="text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{type.name}</h3>
                    <p className="text-sm text-slate-500">{type.serviceCount} bank{type.serviceCount !== 1 ? 's' : ''} offering</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  if (isLoggedIn) return <DashboardLayout>{content}</DashboardLayout>;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-lg flex items-center justify-center text-white font-bold">F</div>
            <h1 className="text-xl font-bold text-slate-900">FinBroker</h1>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate('/login')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition">Sign In</button>
            <button onClick={() => navigate('/register')} className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition">Register</button>
          </div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-6 py-8">{content}</div>
    </div>
  );
};

export default MarketplaceCategoryPage;
