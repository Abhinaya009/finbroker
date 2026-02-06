/**
 * Marketplace Page
 * Financial services marketplace showing all available categories
 * Temporary dummy data - Will be replaced with API response from backend
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { MARKETPLACE_CATEGORIES } from '../../constants/marketplace';
import { ChevronRight, Sparkles, ShieldCheck, Users, TrendingUp } from 'lucide-react';

const MarketplacePage = () => {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="space-y-10 animate-in fade-in duration-500 pb-20">
        {/* Hero Header */}
        <header className="relative py-16 px-12 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 rounded-[48px] text-white overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/15 rounded-full text-xs font-bold uppercase tracking-[0.1em] mb-8 border border-white/20 backdrop-blur-md">
              <Sparkles size={16} className="text-amber-400" /> 
              Discover Your Financial Potential
            </div>
            
            <h1 className="text-6xl font-black tracking-tight mb-6 leading-tight">
              Banking <span className="text-indigo-200">Simplified.</span>
            </h1>
            
            <p className="text-xl text-indigo-50 font-medium leading-relaxed max-w-2xl mb-10">
              India's most powerful financial marketplace. Instant comparisons, pre-approved offers, and direct applications.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-5 py-3 bg-indigo-500/30 rounded-2xl border border-white/10 backdrop-blur-sm">
                <ShieldCheck size={18} className="text-emerald-400" />
                <span className="text-sm font-bold">100% Secure & Verified</span>
              </div>
              <div className="flex items-center gap-2 px-5 py-3 bg-indigo-500/30 rounded-2xl border border-white/10 backdrop-blur-sm">
                <Users size={18} className="text-sky-400" />
                <span className="text-sm font-bold">18+ Partner Banks</span>
              </div>
              <div className="flex items-center gap-2 px-5 py-3 bg-indigo-500/30 rounded-2xl border border-white/10 backdrop-blur-sm">
                <TrendingUp size={18} className="text-amber-400" />
                <span className="text-sm font-bold">Instant Approvals</span>
              </div>
            </div>
          </div>
        </header>

        {/* Categories Section */}
        <section>
          <div className="flex items-center justify-between mb-10 px-2">
            <div>
              <h2 className="text-3xl font-black text-slate-900">Explore Categories</h2>
              <p className="text-slate-500 mt-1 font-medium">Choose your financial service category</p>
            </div>
            <div className="hidden md:flex h-px flex-1 bg-slate-200 mx-8 max-w-md" />
            <div className="hidden md:block text-slate-500 font-bold bg-slate-50 px-5 py-2.5 rounded-2xl border border-slate-100">
              {MARKETPLACE_CATEGORIES.length} Specialized Sectors
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {MARKETPLACE_CATEGORIES.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => navigate(`/marketplace/${category.id}`)}
                  className="group bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 hover:border-indigo-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-left flex flex-col items-center text-center"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-50 to-slate-100 text-indigo-600 rounded-[28px] flex items-center justify-center mb-6 group-hover:from-indigo-600 group-hover:to-indigo-700 group-hover:text-white transition-all duration-300 shadow-md group-hover:shadow-xl group-hover:scale-110">
                    <IconComponent size={32} strokeWidth={2.5} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                    {category.label}
                  </h3>
                  
                  <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-1">
                    {category.description}
                  </p>
                  
                  <div className="w-full flex items-center justify-center gap-2 text-indigo-600 font-bold text-sm bg-indigo-50 py-3 px-4 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    Explore <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Premium CTA Section */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-12 md:p-16 rounded-[48px] text-white relative overflow-hidden shadow-2xl">
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px]" />
          <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/20 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-indigo-500/30">
                <Sparkles size={14} className="text-amber-400" />
                Premium Benefits
              </div>
              
              <h3 className="text-4xl font-black mb-6 leading-tight">
                Unlock Exclusive Banking Benefits
              </h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                Our partner banks provide personalized interest rates based on your FinBroker profile. 
                Verified users get priority processing and exclusive cashback on card applications.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-emerald-500/20 rounded-xl">
                    <ShieldCheck size={20} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Verified Profile</p>
                    <p className="text-sm text-slate-400">Better approval rates</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-amber-500/20 rounded-xl">
                    <TrendingUp size={20} className="text-amber-400" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Priority Processing</p>
                    <p className="text-sm text-slate-400">Faster approvals</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-4 min-w-[280px]">
              <button 
                onClick={() => navigate('/profile')}
                className="px-10 py-6 bg-white text-slate-900 rounded-[24px] font-black text-lg hover:bg-indigo-50 transition-all shadow-2xl hover:scale-105 active:scale-95"
              >
                Complete My Profile
              </button>
              <p className="text-center text-slate-400 text-sm font-bold">
                ⚡ Takes only 2 minutes
              </p>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Partner Banks', value: '18+', color: 'indigo' },
            { label: 'Products Listed', value: '500+', color: 'emerald' },
            { label: 'Applications', value: '50K+', color: 'amber' },
            { label: 'Avg. Rating', value: '4.7★', color: 'rose' },
          ].map((stat, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br from-${stat.color}-50 to-white p-8 rounded-[32px] border border-${stat.color}-100 shadow-sm hover:shadow-lg transition-all text-center`}
            >
              <p className={`text-4xl font-black text-${stat.color}-600 mb-2`}>{stat.value}</p>
              <p className="text-sm font-bold text-slate-600 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </section>
      </div>
    </DashboardLayout>
  );
};

export default MarketplacePage;
