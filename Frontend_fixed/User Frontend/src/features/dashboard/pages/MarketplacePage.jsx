/**
 * Marketplace Page -- Public
 * Anyone can browse categories.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { FolderOpen, ChevronRight, RefreshCw, AlertCircle } from 'lucide-react';
import { getServiceCategories, getAllBankServices, getServiceTypesByCategory } from '../../../services/api';

const MarketplacePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isLoggedIn = !!user;
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const [allCategories, allServices] = await Promise.all([
          getServiceCategories(),
          getAllBankServices(),
        ]);

        const typesPerCategory = await Promise.all(
          allCategories.map(async (cat) => {
            try {
              const types = await getServiceTypesByCategory(cat.categoryId);
              return { categoryId: cat.categoryId, typeIds: types.map(t => t.serviceTypeId) };
            } catch { return { categoryId: cat.categoryId, typeIds: [] }; }
          })
        );

        const catTypeMap = {};
        typesPerCategory.forEach(({ categoryId, typeIds }) => { catTypeMap[categoryId] = new Set(typeIds); });

        const catServiceCount = {};
        allServices.forEach((svc) => {
          if (!svc.isActive) return;
          for (const [catId, typeIds] of Object.entries(catTypeMap)) {
            if (typeIds.has(svc.serviceTypeId)) {
              catServiceCount[catId] = (catServiceCount[catId] || 0) + 1;
            }
          }
        });

        setCategories(
          allCategories.filter((cat) => (catServiceCount[cat.categoryId] || 0) > 0)
            .map((cat) => ({ ...cat, serviceCount: catServiceCount[cat.categoryId] || 0 }))
        );
      } catch (err) {
        setError(err.message || 'Failed to load marketplace');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const content = (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Marketplace</h1>
        <p className="text-slate-500 mt-2">Browse financial service categories</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
      ) : error ? (
        <div className="flex flex-col items-center py-20">
          <AlertCircle size={48} className="text-red-500 mb-4" />
          <p className="text-slate-600">{error}</p>
        </div>
      ) : categories.length === 0 ? (
        <div className="flex flex-col items-center py-20">
          <FolderOpen size={48} className="text-slate-400 mb-4" />
          <h3 className="text-xl font-bold text-slate-900">No Services Available</h3>
          <p className="text-slate-500">Check back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <button key={cat.categoryId} onClick={() => navigate(`/marketplace/${cat.categoryId}`)}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-indigo-400 hover:shadow-lg transition-all text-left group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <FolderOpen size={24} className="text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{cat.name}</h3>
                    <p className="text-sm text-slate-500">{cat.serviceCount} service{cat.serviceCount !== 1 ? 's' : ''} available</p>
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

export default MarketplacePage;
