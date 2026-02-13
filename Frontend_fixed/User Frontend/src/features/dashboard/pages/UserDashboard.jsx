/**
 * User Dashboard Page
 * Main landing page for authenticated users
 * Fetches real data from APIs.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import StatCard from '../components/StatCard';
import {
  CreditCard, ShieldCheck, ArrowUpRight, Briefcase, Sparkles, RefreshCw,
} from 'lucide-react';
import { getCreditScore, getFinancialProfile, getKycStatus, getMyApplications } from '../../../services/api';

const CREDIT_HEALTH_INDICATORS = {
  EXCELLENT: { label: 'Excellent', color: '#10b981', scoreRange: [800, 900] },
  GOOD: { label: 'Good', color: '#3b82f6', scoreRange: [750, 799] },
  FAIR: { label: 'Fair', color: '#f59e0b', scoreRange: [650, 749] },
  POOR: { label: 'Poor', color: '#ef4444', scoreRange: [300, 649] },
};

const getCreditHealthIndicator = (score) => {
  for (const value of Object.values(CREDIT_HEALTH_INDICATORS)) {
    const [min, max] = value.scoreRange;
    if (score >= min && score <= max) return value;
  }
  return CREDIT_HEALTH_INDICATORS.POOR;
};

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [cibilScore, setCibilScore] = useState(null);
  const [kycStatus, setKycStatus] = useState(null);
  const [financial, setFinancial] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const safe = async (fn) => { try { return await fn(); } catch { return null; } };

    const load = async () => {
      setLoading(true);
      const [scoreData, kycData, finData, appsData] = await Promise.all([
        safe(getCreditScore),
        safe(getKycStatus),
        safe(getFinancialProfile),
        safe(getMyApplications),
      ]);
      if (scoreData) setCibilScore(scoreData.score);
      if (kycData) setKycStatus(kycData.status);
      if (finData) setFinancial(finData);
      if (appsData && Array.isArray(appsData)) setApplications(appsData);
      setLoading(false);
    };
    load();
  }, []);

  if (!user) return null;

  const displayName = user.fullName || user.name || 'Client';
  const creditHealth = cibilScore ? getCreditHealthIndicator(cibilScore) : null;
  const activeServices = applications.filter(a => a.serviceStatus === 'Approved').length;
  const pendingApps = applications.filter(a => a.serviceStatus === 'Submitted').length;

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-slate-900">
            Welcome back, <span className="text-indigo-600">{displayName}</span>
          </h1>
          <p className="text-slate-500 mt-2">Your financial overview is ready for review.</p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <RefreshCw size={32} className="text-indigo-500 animate-spin" />
          </div>
        ) : (
          <>
            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div onClick={() => navigate('/cibil-details')} className="cursor-pointer transition-transform hover:scale-105">
                <StatCard
                  title="CIBIL Score"
                  value={cibilScore || '--'}
                  icon={<ShieldCheck size={24} />}
                  color="bg-indigo-600"
                  description={creditHealth ? `${creditHealth.label} Standing` : 'Complete KYC to get score'}
                />
              </div>

              <div onClick={() => navigate('/services')} className="cursor-pointer transition-transform hover:scale-105">
                <StatCard
                  title="Active Services"
                  value={activeServices}
                  icon={<Briefcase size={24} />}
                  color="bg-emerald-600"
                  description="Approved services"
                />
              </div>

              <StatCard
                title="Pending Applications"
                value={pendingApps}
                icon={<ArrowUpRight size={24} />}
                color="bg-amber-600"
                description="Awaiting approval"
              />

              <StatCard
                title="KYC Status"
                value={kycStatus || 'Not Submitted'}
                icon={<CreditCard size={24} />}
                color={kycStatus === 'Approved' ? 'bg-emerald-600' : kycStatus === 'Pending' ? 'bg-amber-600' : 'bg-slate-600'}
                description={kycStatus === 'Approved' ? 'Verified' : 'Submit in Profile'}
              />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button
                onClick={() => navigate('/recommendations')}
                className="group bg-gradient-to-br from-purple-600 to-indigo-600 p-6 rounded-[28px] text-white hover:shadow-2xl transition-all duration-300 hover:scale-105 text-left relative overflow-hidden"
              >
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="p-3 bg-white/20 rounded-2xl w-fit mb-4 backdrop-blur-sm">
                    <Sparkles size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Get Recommendations</h3>
                  <p className="text-indigo-100 text-sm font-medium mb-4">Services tailored to your credit profile</p>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span>Explore Now</span>
                    <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </button>

              <button
                onClick={() => navigate('/marketplace')}
                className="group bg-gradient-to-br from-emerald-600 to-teal-600 p-6 rounded-[28px] text-white hover:shadow-2xl transition-all duration-300 hover:scale-105 text-left relative overflow-hidden"
              >
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="p-3 bg-white/20 rounded-2xl w-fit mb-4 backdrop-blur-sm">
                    <CreditCard size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Browse Marketplace</h3>
                  <p className="text-emerald-100 text-sm font-medium mb-4">Explore all available bank services</p>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span>Shop Now</span>
                    <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </button>

              {/* Show Complete Profile only if financial or KYC is incomplete */}
              {(!financial || kycStatus !== 'Approved') && (
                <button
                  onClick={() => navigate('/profile')}
                  className="group bg-gradient-to-br from-amber-600 to-orange-600 p-6 rounded-[28px] text-white hover:shadow-2xl transition-all duration-300 hover:scale-105 text-left relative overflow-hidden"
                >
                  <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="relative z-10">
                    <div className="p-3 bg-white/20 rounded-2xl w-fit mb-4 backdrop-blur-sm">
                      <ShieldCheck size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Complete Profile</h3>
                    <p className="text-amber-100 text-sm font-medium mb-4">
                      {!financial && kycStatus !== 'Approved' ? 'Add financial info & complete KYC' :
                       !financial ? 'Add your financial details' :
                       'Complete KYC verification'}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <span>Finish Setup</span>
                      <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </button>
              )}
            </div>

            {/* Financial Info */}
            {financial && (
              <div className="bg-slate-900 p-8 rounded-[32px] text-white relative overflow-hidden shadow-xl">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest mb-6">Financial Profile</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex justify-between items-center hover:bg-slate-800/50 -mx-4 px-4 py-3 rounded-xl transition-all">
                      <span className="text-slate-400 text-sm font-medium">Annual Income</span>
                      <span className="font-bold text-lg">
                        {financial.annualIncome
                          ? `₹${Number(financial.annualIncome).toLocaleString('en-IN')}`
                          : 'Not set'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center hover:bg-slate-800/50 -mx-4 px-4 py-3 rounded-xl transition-all">
                      <span className="text-slate-400 text-sm font-medium">Occupation</span>
                      <span className="font-bold text-lg">{financial.currentOccupation || 'Not set'}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CIBIL Score Card */}
            {cibilScore && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Credit Score</h2>
                    <p className="text-slate-500 text-sm mt-1">Generated after KYC verification</p>
                  </div>
                  <span
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ backgroundColor: `${creditHealth.color}20`, color: creditHealth.color }}
                  >
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: creditHealth.color }} />
                    {creditHealth.label}
                  </span>
                </div>
                <div className="text-center py-8">
                  <p className="text-7xl font-black text-slate-900">{cibilScore}</p>
                  <p className="text-slate-500 mt-2">out of 900</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default UserDashboard;
