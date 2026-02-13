/**
 * Recommendations Page -- Real API
 * Shows eligible services. Greyed out if financial profile or KYC incomplete.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import {
  Sparkles, RefreshCw, AlertCircle, Percent, CreditCard, Award, Check, Building2, Lock, ShieldCheck,
  IndianRupee, AlertTriangle, ChevronRight,
} from 'lucide-react';
import { getAllBankServices, getCreditScore, applyForService, getKycStatus, getFinancialProfile } from '../../../services/api';

const RecommendationsPage = () => {
  const navigate = useNavigate();
  const [allServices, setAllServices] = useState([]);
  const [cibilScore, setCibilScore] = useState(null);
  const [kycStatus, setKycStatus] = useState(null); // null, "Pending", "Approved", "Rejected"
  const [hasFinancial, setHasFinancial] = useState(false);
  const [loading, setLoading] = useState(true);
  const [applyingId, setApplyingId] = useState(null);
  const [appliedIds, setAppliedIds] = useState(new Set());
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const safe = async (fn) => { try { return await fn(); } catch { return null; } };

      const [services, scoreData, kycData, finData] = await Promise.all([
        safe(getAllBankServices),
        safe(getCreditScore),
        safe(getKycStatus),
        safe(getFinancialProfile),
      ]);

      setAllServices(Array.isArray(services) ? services.filter(s => s.isActive) : []);
      setCibilScore(scoreData?.score || null);
      setKycStatus(kycData?.status || null);
      setHasFinancial(!!finData);
      setLoading(false);
    };
    load();
  }, []);

  const kycApproved = kycStatus === 'Approved';
  const profileComplete = kycApproved && hasFinancial;
  const canApply = profileComplete && !!cibilScore;

  // Build incomplete reasons
  const incompleteReasons = [];
  if (!hasFinancial) incompleteReasons.push({ icon: IndianRupee, text: 'Financial profile not completed', action: 'Go to Financial Profile', tab: 'FINANCIAL' });
  if (!kycStatus) incompleteReasons.push({ icon: ShieldCheck, text: 'KYC not submitted', action: 'Submit KYC', tab: 'KYC' });
  else if (kycStatus === 'Pending') incompleteReasons.push({ icon: ShieldCheck, text: 'KYC verification is pending admin approval', action: null });
  else if (!kycApproved) incompleteReasons.push({ icon: ShieldCheck, text: 'KYC not approved', action: null });
  if (!cibilScore && kycApproved) incompleteReasons.push({ icon: CreditCard, text: 'CIBIL score not yet generated', action: null });

  // Filter eligible services
  const eligibleServices = cibilScore
    ? allServices.filter(s => cibilScore >= s.minCibil).sort((a, b) => a.interestRate - b.interestRate)
    : allServices.sort((a, b) => a.interestRate - b.interestRate);

  const handleApply = async (bankServiceId) => {
    setApplyingId(bankServiceId);
    setMessage(null);
    try {
      await applyForService(bankServiceId);
      setAppliedIds((prev) => new Set(prev).add(bankServiceId));
      setMessage({ type: 'success', text: 'Application submitted!' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to apply' });
    } finally {
      setApplyingId(null);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Sparkles size={28} className="text-indigo-600" />
            Recommendations
          </h1>
          <p className="text-slate-500 mt-2">
            {canApply
              ? `${eligibleServices.length} services you're eligible for (CIBIL: ${cibilScore})`
              : 'Complete your profile to get personalized recommendations'}
          </p>
        </div>

        {/* Incomplete profile warnings */}
        {!loading && incompleteReasons.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle size={18} className="text-amber-600" />
              <h3 className="text-sm font-bold text-amber-800">Complete your profile to apply for services</h3>
            </div>
            {incompleteReasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <div key={i} className="flex items-center justify-between bg-white rounded-xl p-3 border border-amber-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                      <Icon size={16} className="text-amber-600" />
                    </div>
                    <span className="text-sm text-slate-700 font-medium">{reason.text}</span>
                  </div>
                  {reason.action && (
                    <button onClick={() => navigate('/profile')}
                      className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition">
                      {reason.action} <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {message && (
          <div className={`p-4 rounded-xl text-sm font-semibold ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
            {message.text}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
        ) : eligibleServices.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <Building2 size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No Services Available</h3>
            <p className="text-slate-500">{cibilScore ? 'No services match your credit profile.' : 'Complete your profile to see recommendations.'}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eligibleServices.map((service) => {
              const isGreyedOut = !canApply;

              return (
                <div key={service.bankServiceId}
                  className={`rounded-2xl border p-6 space-y-4 transition-shadow relative ${
                    isGreyedOut ? 'bg-slate-100 border-slate-200 opacity-60' : 'bg-white border-slate-200 hover:shadow-lg'
                  }`}>

                  {isGreyedOut && (
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 border border-slate-300 rounded-full">
                      <Lock size={14} className="text-slate-500" />
                      <span className="text-xs font-bold text-slate-600">Profile Incomplete</span>
                    </div>
                  )}

                  {!isGreyedOut && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">Eligible</span>
                    </div>
                  )}

                  <div className="pr-28">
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
                      <p className="text-base font-bold text-slate-900">{service.minCibil}</p>
                    </div>
                  </div>

                  {service.perks && (
                    <div className="pt-3 border-t border-slate-100">
                      <p className="text-xs text-slate-500 font-semibold flex items-center gap-1 mb-1"><Award size={12} /> Perks</p>
                      <p className="text-sm text-slate-700">{service.perks}</p>
                    </div>
                  )}

                  <button
                    onClick={() => canApply && handleApply(service.bankServiceId)}
                    disabled={!canApply || applyingId === service.bankServiceId || appliedIds.has(service.bankServiceId)}
                    className={`w-full py-3 font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
                      appliedIds.has(service.bankServiceId) ? 'bg-emerald-100 text-emerald-700 cursor-default' :
                      !canApply ? 'bg-slate-200 text-slate-400 cursor-not-allowed' :
                      'bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50'
                    }`}>
                    {appliedIds.has(service.bankServiceId) ? <><Check size={16} /> Applied</> :
                     !canApply ? <><Lock size={16} /> Complete Profile to Apply</> :
                     applyingId === service.bankServiceId ? <><RefreshCw size={16} className="animate-spin" /> Applying...</> :
                     'Apply Now'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default RecommendationsPage;
