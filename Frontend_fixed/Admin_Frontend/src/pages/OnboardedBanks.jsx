import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader, SectionCard } from '../components/common';
import { Building2, Mail, FileText, Calendar, RefreshCw, AlertCircle, ChevronRight } from 'lucide-react';
import { fetchOnboardedBanks } from '../services/api';

const OnboardedBanks = () => {
  const navigate = useNavigate();
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadBanks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOnboardedBanks();
      setBanks(data);
    } catch (err) {
      console.error('Failed to fetch onboarded banks:', err);
      setError(err.message || 'Failed to load onboarded banks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBanks();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Onboarded Banks"
          description="Manage all banks registered with the FinBroker platform"
        />
        <div className="flex flex-col items-center justify-center py-20">
          <RefreshCw size={40} className="text-indigo-500 animate-spin mb-4" />
          <p className="text-slate-600 font-semibold">Loading onboarded banks...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Onboarded Banks"
          description="Manage all banks registered with the FinBroker platform"
        />
        <div className="flex flex-col items-center justify-center py-20">
          <AlertCircle size={48} className="text-red-500 mb-4" />
          <h3 className="text-xl font-black text-slate-900 mb-2">Failed to Load</h3>
          <p className="text-slate-600 mb-4">{error}</p>
          <button
            onClick={loadBanks}
            className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-[12px] hover:bg-indigo-700 transition-colors"
          >
            <RefreshCw size={16} />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader
          title="Onboarded Banks"
          description="Manage all banks registered with the FinBroker platform"
        />
        <button
          onClick={loadBanks}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-[12px] hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {banks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Building2 size={48} className="text-slate-400 mb-4" />
          <h3 className="text-xl font-black text-slate-900 mb-2">No Onboarded Banks</h3>
          <p className="text-slate-600">Approved banks will appear here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {banks.map((bank) => (
            <div
              key={bank.bankId}
              onClick={() => navigate(`/onboarded-banks/${bank.bankId}/services`, { state: { bankName: bank.name } })}
              className="cursor-pointer hover:shadow-lg transition-shadow rounded-[24px]"
            >
              <SectionCard>
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                      <Building2 size={20} className="text-indigo-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-black text-slate-900 truncate">
                        {bank.name}
                      </h3>
                      <p className="text-xs text-slate-500 font-mono">
                        {bank.licenseNumber}
                      </p>
                    </div>
                    <ChevronRight size={20} className="text-slate-400 flex-shrink-0 mt-1" />
                  </div>

                  {/* Contact Info */}
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500 font-semibold flex items-center gap-2 mb-1">
                      <Mail size={14} />
                      Contact Email
                    </p>
                    <p className="text-sm font-mono text-blue-600 truncate">
                      {bank.contactEmail}
                    </p>
                  </div>

                  {/* Joined Date */}
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500 font-semibold flex items-center gap-2 mb-1">
                      <Calendar size={14} />
                      Joined
                    </p>
                    <p className="text-sm text-slate-900">
                      {new Date(bank.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>

                  {/* Status Badge */}
                  <div className="pt-3 border-t border-slate-100">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                      Active
                    </span>
                  </div>
                </div>
              </SectionCard>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OnboardedBanks;
