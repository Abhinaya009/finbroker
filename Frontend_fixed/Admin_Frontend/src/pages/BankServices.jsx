import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { PageHeader, SectionCard } from '../components/common';
import {
  ChevronLeft,
  RefreshCw,
  AlertCircle,
  Percent,
  CreditCard,
  FileText,
  Award,
  Tag,
} from 'lucide-react';
import { fetchBankServicesByBankId } from '../services/api';

const BankServices = () => {
  const { bankId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const bankName = location.state?.bankName || `Bank #${bankId}`;

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadServices = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchBankServicesByBankId(bankId);
      setServices(data);
    } catch (err) {
      console.error('Failed to fetch bank services:', err);
      setError(err.message || 'Failed to load services');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, [bankId]);

  // Loading
  if (loading) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => navigate('/onboarded-banks')}
          className="flex items-center gap-2 px-4 py-2 rounded-[12px] bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition"
        >
          <ChevronLeft size={16} />
          Back to Banks
        </button>
        <PageHeader title={bankName} description="Loading services..." />
        <div className="flex flex-col items-center justify-center py-20">
          <RefreshCw size={40} className="text-indigo-500 animate-spin mb-4" />
          <p className="text-slate-600 font-semibold">Loading services...</p>
        </div>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => navigate('/onboarded-banks')}
          className="flex items-center gap-2 px-4 py-2 rounded-[12px] bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition"
        >
          <ChevronLeft size={16} />
          Back to Banks
        </button>
        <PageHeader title={bankName} description="Services" />
        <div className="flex flex-col items-center justify-center py-20">
          <AlertCircle size={48} className="text-red-500 mb-4" />
          <h3 className="text-xl font-black text-slate-900 mb-2">Failed to Load</h3>
          <p className="text-slate-600 mb-4">{error}</p>
          <button
            onClick={loadServices}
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
      {/* Back button */}
      <button
        onClick={() => navigate('/onboarded-banks')}
        className="flex items-center gap-2 px-4 py-2 rounded-[12px] bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition"
      >
        <ChevronLeft size={16} />
        Back to Banks
      </button>

      {/* Header */}
      <div className="flex items-center justify-between">
        <PageHeader
          title={bankName}
          description={`${services.length} service${services.length !== 1 ? 's' : ''} offered`}
        />
        <button
          onClick={loadServices}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-[12px] hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Services grid */}
      {services.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <FileText size={48} className="text-slate-400 mb-4" />
          <h3 className="text-xl font-black text-slate-900 mb-2">No Services</h3>
          <p className="text-slate-600">This bank hasn't published any services yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service) => (
            <SectionCard key={service.bankServiceId}>
              <div className="space-y-4">
                {/* Title + Status */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-black text-slate-900">
                    {service.title}
                  </h3>
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                      service.isActive
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {service.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500 font-semibold flex items-center gap-2 mb-1">
                      <Percent size={14} />
                      Interest Rate
                    </p>
                    <p className="text-base font-black text-slate-900">
                      {service.interestRate}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold flex items-center gap-2 mb-1">
                      <CreditCard size={14} />
                      Min CIBIL
                    </p>
                    <p className="text-base font-black text-slate-900">
                      {service.minCibil}
                    </p>
                  </div>
                </div>

                {/* Perks */}
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold flex items-center gap-2 mb-1">
                    <Award size={14} />
                    Perks
                  </p>
                  <p className="text-sm text-slate-700">{service.perks}</p>
                </div>

                {/* Terms */}
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold flex items-center gap-2 mb-1">
                    <FileText size={14} />
                    Terms
                  </p>
                  <p className="text-sm text-slate-700">{service.terms}</p>
                </div>
              </div>
            </SectionCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default BankServices;
