/**
 * Marketplace Bank List Page -- Public + Authenticated
 * Anyone can browse. Login required to apply.
 * KYC must be Approved + CIBIL >= minCibil to apply.
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import {
  ChevronLeft, RefreshCw, AlertCircle, Percent, CreditCard, Award, FileText,
  Check, Building2, Lock, ShieldCheck, LogIn,
} from 'lucide-react';
import { getAllBankServices, applyForService, getKycStatus, getCreditScore } from '../../../services/api';

const MarketplaceBankListPage = () => {
  const { categoryId, cardTypeId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isLoggedIn = !!user;

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applyingId, setApplyingId] = useState(null);
  const [appliedIds, setAppliedIds] = useState(new Set());
  const [applyMessage, setApplyMessage] = useState(null);

  const [kycApproved, setKycApproved] = useState(false);
  const [cibilScore, setCibilScore] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const safe = async (fn) => { try { return await fn(); } catch { return null; } };

      const [allServices, kycData, scoreData] = await Promise.all([
        safe(getAllBankServices),
        isLoggedIn ? safe(getKycStatus) : Promise.resolve(null),
        isLoggedIn ? safe(getCreditScore) : Promise.resolve(null),
      ]);

      const serviceTypeId = Number(cardTypeId);
      setServices(Array.isArray(allServices) ? allServices.filter(s => s.serviceTypeId === serviceTypeId) : []);
      setKycApproved(kycData?.status === 'Approved');
      setCibilScore(scoreData?.score || null);
      setLoading(false);
    };
    load();
  }, [cardTypeId, isLoggedIn]);

  const handleApply = async (bankServiceId) => {
    if (!isLoggedIn) {
      navigate('/login', { state: { redirectTo: `/marketplace/${categoryId}/${cardTypeId}` } });
      return;
    }
    setApplyingId(bankServiceId);
    setApplyMessage(null);
    try {
      await applyForService(bankServiceId);
      setAppliedIds((prev) => new Set(prev).add(bankServiceId));
      setApplyMessage({ type: 'success', text: 'Application submitted successfully!' });
    } catch (err) {
      setApplyMessage({ type: 'error', text: err.message || 'Failed to apply' });
    } finally {
      setApplyingId(null);
      setTimeout(() => setApplyMessage(null), 4000);
    }
  };

  const isEligible = (minCibil) => cibilScore && cibilScore >= minCibil;

  const content = (
    <div className="space-y-8">
      <button onClick={() => navigate(`/marketplace/${categoryId}`)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition">
        <ChevronLeft size={16} /> Back to Service Types
      </button>

      <div>
        <h1 className="text-3xl font-bold text-slate-900">Available Services</h1>
        <p className="text-slate-500 mt-2">
          {!loading && !error && `${services.length} service${services.length !== 1 ? 's' : ''} found.`}
          {loading && 'Loading services...'}
        </p>
      </div>

      {/* Login prompt for guests */}
      {!loading && !isLoggedIn && (
        <div className="flex items-center gap-3 p-4 bg-indigo-50 border border-indigo-200 rounded-xl">
          <LogIn size={20} className="text-indigo-600 flex-shrink-0" />
          <div>
            <p className="text-sm font-bold text-indigo-800">Login to apply for services</p>
            <p className="text-xs text-indigo-600 mt-0.5">
              <button onClick={() => navigate('/login')} className="underline font-semibold">Sign in</button> or{' '}
              <button onClick={() => navigate('/register')} className="underline font-semibold">create an account</button> to apply.
            </p>
          </div>
        </div>
      )}

      {/* KYC Warning for logged-in users */}
      {!loading && isLoggedIn && !kycApproved && (
        <div className="flex items-center gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <ShieldCheck size={20} className="text-amber-600 flex-shrink-0" />
          <div>
            <p className="text-sm font-bold text-amber-800">KYC verification required</p>
            <p className="text-xs text-amber-600 mt-0.5">
              Complete and get your KYC approved to apply.
              <button onClick={() => navigate('/profile')} className="underline ml-1 font-semibold">Go to Profile</button>
            </p>
          </div>
        </div>
      )}

      {applyMessage && (
        <div className={`p-4 rounded-xl text-sm font-semibold ${applyMessage.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
          {applyMessage.text}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
      ) : error ? (
        <div className="flex flex-col items-center py-20">
          <AlertCircle size={48} className="text-red-500 mb-4" />
          <p className="text-slate-600">{error}</p>
        </div>
      ) : services.length === 0 ? (
        <div className="flex flex-col items-center py-20">
          <Building2 size={48} className="text-slate-400 mb-4" />
          <h3 className="text-xl font-bold text-slate-900">No Services Available</h3>
          <p className="text-slate-500">No banks are offering this service type yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => {
            const eligible = isLoggedIn ? isEligible(service.minCibil) : true; // guests see all cards normally
            const canApply = isLoggedIn && kycApproved && eligible;
            const isGreyedOut = isLoggedIn && !kycApproved;

            return (
              <div key={service.bankServiceId}
                className={`rounded-2xl border p-6 space-y-4 transition-shadow relative ${
                  isGreyedOut ? 'bg-slate-100 border-slate-200 opacity-60' :
                  isLoggedIn && !eligible ? 'bg-white border-slate-200 opacity-80' :
                  'bg-white border-slate-200 hover:shadow-lg'
                }`}>

                {/* Badges */}
                {isLoggedIn && !isGreyedOut && !eligible && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-red-50 border border-red-200 rounded-full">
                    <Lock size={14} className="text-red-500" />
                    <span className="text-xs font-bold text-red-600">Not Eligible</span>
                  </div>
                )}
                {isGreyedOut && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 border border-slate-300 rounded-full">
                    <Lock size={14} className="text-slate-500" />
                    <span className="text-xs font-bold text-slate-600">KYC Required</span>
                  </div>
                )}

                <div className={isLoggedIn && (!eligible || isGreyedOut) ? 'pr-28' : ''}>
                  <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                  <p className="text-sm text-indigo-600 font-medium">{service.bankName}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500 font-semibold flex items-center gap-1"><Percent size={12} /> Interest Rate</p>
                    <p className="text-base font-bold text-slate-900">{service.interestRate}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold flex items-center gap-1"><CreditCard size={12} /> Min CIBIL</p>
                    <p className={`text-base font-bold ${isLoggedIn && !eligible ? 'text-red-600' : 'text-slate-900'}`}>
                      {service.minCibil}
                      {isLoggedIn && cibilScore && !eligible && (
                        <span className="text-xs font-normal text-red-500 ml-1">(yours: {cibilScore})</span>
                      )}
                    </p>
                  </div>
                </div>

                {service.perks && (
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500 font-semibold flex items-center gap-1 mb-1"><Award size={12} /> Perks</p>
                    <p className="text-sm text-slate-700">{service.perks}</p>
                  </div>
                )}

                {service.terms && (
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500 font-semibold flex items-center gap-1 mb-1"><FileText size={12} /> Terms</p>
                    <p className="text-sm text-slate-700">{service.terms}</p>
                  </div>
                )}

                {/* Apply / Login button */}
                <button
                  onClick={() => handleApply(service.bankServiceId)}
                  disabled={(isLoggedIn && !canApply) || applyingId === service.bankServiceId || appliedIds.has(service.bankServiceId)}
                  className={`w-full py-3 font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
                    appliedIds.has(service.bankServiceId) ? 'bg-emerald-100 text-emerald-700 cursor-default' :
                    !isLoggedIn ? 'bg-indigo-600 text-white hover:bg-indigo-700' :
                    !canApply ? 'bg-slate-200 text-slate-400 cursor-not-allowed' :
                    'bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50'
                  }`}
                >
                  {appliedIds.has(service.bankServiceId) ? <><Check size={16} /> Applied</> :
                   !isLoggedIn ? <><LogIn size={16} /> Login to Apply</> :
                   applyingId === service.bankServiceId ? <><RefreshCw size={16} className="animate-spin" /> Applying...</> :
                   !kycApproved ? <><Lock size={16} /> KYC Required</> :
                   !eligible ? <><Lock size={16} /> CIBIL Score Too Low</> :
                   'Apply Now'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  // Use DashboardLayout for logged-in users, simple wrapper for guests
  if (isLoggedIn) {
    return <DashboardLayout>{content}</DashboardLayout>;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Simple public header */}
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

export default MarketplaceBankListPage;
