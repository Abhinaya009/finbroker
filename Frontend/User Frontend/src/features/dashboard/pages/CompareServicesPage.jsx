import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, IndianRupee, Sparkles } from 'lucide-react';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { useAuth } from '../../../hooks/useAuth';

const parseNumber = (value) => {
  const match = String(value || '').match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : null;
};

const parseDays = (text) => {
  if (!text) return null;
  if (text.includes('hour')) return 1;
  const range = text.match(/(\d+)(?:\s*-\s*(\d+))?\s*days/);
  if (range) {
    const low = Number(range[1]);
    const high = range[2] ? Number(range[2]) : low;
    return (low + high) / 2;
  }
  return null;
};

const formatEligibility = (eligibility) => {
  if (!eligibility) return 'Eligibility varies by profile.';
  const parts = [];
  if (eligibility.minCibil) parts.push(`CIBIL ${eligibility.minCibil}+`);
  if (eligibility.minIncome) parts.push(`Income ₹${eligibility.minIncome.toLocaleString()}/mo+`);
  return parts.length > 0 ? parts.join(' • ') : 'Eligibility varies by profile.';
};

export default function CompareServicesPage() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const services = location.state?.services || [];
  const [primaryId, setPrimaryId] = useState(() => services[0]?.id || '');
  const [secondaryId, setSecondaryId] = useState('');

  const primaryService = useMemo(
    () => services.find((service) => service.id === primaryId) || null,
    [services, primaryId]
  );

  const sameTypeServices = useMemo(() => {
    if (!primaryService) return services;
    return services.filter((service) => service.categoryId === primaryService.categoryId);
  }, [services, primaryService]);

  useEffect(() => {
    if (!primaryService) return;
    const validSecondary = sameTypeServices.some((service) => service.id === secondaryId);
    if (!secondaryId || secondaryId === primaryService.id || !validSecondary) {
      const nextService = sameTypeServices.find((service) => service.id !== primaryService.id);
      setSecondaryId(nextService ? nextService.id : '');
    }
  }, [primaryService, sameTypeServices, secondaryId]);

  const secondaryService = useMemo(
    () => services.find((service) => service.id === secondaryId) || null,
    [services, secondaryId]
  );

  const selectedServices = useMemo(
    () => [primaryService, secondaryService].filter(Boolean),
    [primaryService, secondaryService]
  );

  const feeValues = selectedServices.map((service) => service.yearlyFee || 0);
  const minFee = feeValues.length ? Math.min(...feeValues) : null;
  const rateValues = selectedServices.map((service) => parseNumber(service.interestRate)).filter((val) => val !== null);
  const minRate = rateValues.length ? Math.min(...rateValues) : null;
  const timeValues = selectedServices.map((service) => parseDays(service.processingTime)).filter((val) => val !== null);
  const minTime = timeValues.length ? Math.min(...timeValues) : null;

  const handleApply = (service) => {
    if (!user) {
      navigate('/login', { state: { redirectTo: location.pathname } });
      return;
    }
    navigate(`/marketplace/${service.categoryId}/${service.cardTypeId}`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-10 pb-16">
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={() => navigate('/recommendations')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"
          >
            <ChevronLeft size={16} />
            Back to Recommendations
          </button>
          <div className="rounded-[36px] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-10 py-10 text-white shadow-2xl">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-300">
              <Sparkles size={14} />
              Compare Services
            </div>
            <h1 className="mt-4 text-4xl font-black">Side-by-side service comparison</h1>
            <p className="mt-3 text-slate-300 text-base max-w-2xl">
              Compare exactly two services at a time for clarity and speed.
            </p>
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Select services</h2>
              <p className="text-sm text-slate-500">Pick two services of the same type.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Service A</label>
              <select
                value={primaryId}
                onChange={(event) => setPrimaryId(event.target.value)}
                className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#120091]"
              >
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title} • {service.provider}
                  </option>
                ))}
              </select>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Service B</label>
              <select
                value={secondaryId}
                onChange={(event) => setSecondaryId(event.target.value)}
                className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#120091]"
                disabled={!primaryService || sameTypeServices.length <= 1}
              >
                {sameTypeServices
                  .filter((service) => service.id !== primaryId)
                  .map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title} • {service.provider}
                    </option>
                  ))}
              </select>
              <p className="mt-3 text-xs text-slate-500">
                You can compare only services in the same category.
              </p>
            </div>
          </div>
        </div>

        {selectedServices.length < 2 ? (
          <div className="rounded-[28px] border border-dashed border-slate-300 bg-white px-8 py-10 text-center text-slate-500">
            Select two services from the same category to see the comparison table.
          </div>
        ) : (
          <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="min-w-[780px] w-full border-collapse">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400">Feature</th>
                    {selectedServices.map((service) => (
                      <th key={service.id} className="px-6 py-4 text-left border-l border-slate-100">
                        <p className="text-sm font-semibold text-slate-900">{service.title}</p>
                        <p className="text-xs text-slate-500">{service.provider}</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="bg-slate-50 px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Interest rate / fees
                    </td>
                    {selectedServices.map((service) => {
                      const isBestFee = minFee !== null && service.yearlyFee === minFee;
                      const rateValue = parseNumber(service.interestRate);
                      const isBestRate = minRate !== null && rateValue === minRate;
                      return (
                        <td key={service.id + '-fees'} className="px-6 py-5 border-l border-slate-100">
                          <p className={`text-sm font-semibold ${isBestRate ? 'text-emerald-600' : 'text-slate-700'}`}>
                            {service.interestRate || 'Varies'}
                          </p>
                          <p className={`text-xs ${isBestFee ? 'text-emerald-600 font-semibold' : 'text-slate-500'}`}>
                            {service.yearlyFee === 0 ? 'Zero annual fee' : `Annual fee: ₹${service.yearlyFee?.toLocaleString()}`}
                          </p>
                        </td>
                      );
                    })}
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="bg-slate-50 px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Eligibility criteria
                    </td>
                    {selectedServices.map((service) => (
                      <td key={service.id + '-eligibility'} className="px-6 py-5 border-l border-slate-100">
                        <p className="text-sm text-slate-600">{formatEligibility(service.eligibility)}</p>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="bg-slate-50 px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Benefits & rewards
                    </td>
                    {selectedServices.map((service) => (
                      <td key={service.id + '-benefits'} className="px-6 py-5 border-l border-slate-100">
                        <ul className="space-y-2 text-sm text-slate-600">
                          {service.benefits?.slice(0, 4).map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="bg-slate-50 px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Processing time
                    </td>
                    {selectedServices.map((service) => {
                      const timeValue = parseDays(service.processingTime);
                      const isBestTime = minTime !== null && timeValue === minTime;
                      return (
                        <td key={service.id + '-time'} className="px-6 py-5 border-l border-slate-100">
                          <p className={`text-sm font-semibold ${isBestTime ? 'text-emerald-600' : 'text-slate-700'}`}>
                            {service.processingTime}
                          </p>
                        </td>
                      );
                    })}
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="bg-slate-50 px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Bank / provider
                    </td>
                    {selectedServices.map((service) => (
                      <td key={service.id + '-provider'} className="px-6 py-5 border-l border-slate-100">
                        <p className="text-sm font-semibold text-slate-700">{service.provider}</p>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="bg-slate-50 px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Apply
                    </td>
                    {selectedServices.map((service) => (
                      <td key={service.id + '-apply'} className="px-6 py-5 border-l border-slate-100">
                        <button
                          type="button"
                          onClick={() => handleApply(service)}
                          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                        >
                          Apply Now
                          <IndianRupee size={14} />
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
