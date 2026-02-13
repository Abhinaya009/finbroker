/**
 * CIBIL Details Page -- Real API
 * Shows credit score from GET /api/credit-score
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { ShieldCheck, RefreshCw, AlertCircle, ChevronLeft } from 'lucide-react';
import { getCreditScore } from '../../../services/api';

const CREDIT_HEALTH = {
  EXCELLENT: { label: 'Excellent', color: '#10b981', range: [800, 900], desc: 'Outstanding credit profile. You qualify for the best rates.' },
  GOOD: { label: 'Good', color: '#3b82f6', range: [750, 799], desc: 'Strong credit profile. Most lenders will approve you.' },
  FAIR: { label: 'Fair', color: '#f59e0b', range: [650, 749], desc: 'Average credit. Some products may have higher rates.' },
  POOR: { label: 'Poor', color: '#ef4444', range: [300, 649], desc: 'Below average. Focus on improving your credit habits.' },
};

const getHealth = (score) => {
  for (const val of Object.values(CREDIT_HEALTH)) {
    if (score >= val.range[0] && score <= val.range[1]) return val;
  }
  return CREDIT_HEALTH.POOR;
};

const CIBILDetailsPage = () => {
  const navigate = useNavigate();
  const [score, setScore] = useState(null);
  const [retrievedAt, setRetrievedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getCreditScore()
      .then((data) => {
        setScore(data.score);
        setRetrievedAt(data.retrievedAt);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const health = score ? getHealth(score) : null;

  // Score bar percentage (300-900 range)
  const scorePercent = score ? Math.round(((score - 300) / 600) * 100) : 0;

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-3xl mx-auto">
        <button onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition">
          <ChevronLeft size={16} /> Back to Dashboard
        </button>

        <div>
          <h1 className="text-3xl font-bold text-slate-900">CIBIL Score Details</h1>
          <p className="text-slate-500 mt-2">Your credit score and health analysis</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
        ) : error ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <AlertCircle size={48} className="text-amber-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Credit Score Not Available</h3>
            <p className="text-slate-500 mb-6">Complete your KYC verification to get your CIBIL score generated.</p>
            <button onClick={() => navigate('/profile')}
              className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition">
              Go to Profile
            </button>
          </div>
        ) : (
          <>
            {/* Score Card */}
            <div className="bg-white rounded-[32px] border border-slate-200 p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${health.color}20` }}>
                    <ShieldCheck size={24} style={{ color: health.color }} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Credit Score</h2>
                    <p className="text-sm text-slate-500">
                      Retrieved on {new Date(retrievedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </div>
                <span
                  className="px-4 py-1.5 rounded-full text-sm font-bold"
                  style={{ backgroundColor: `${health.color}20`, color: health.color }}
                >
                  {health.label}
                </span>
              </div>

              {/* Big Score */}
              <div className="text-center py-8">
                <p className="text-8xl font-black text-slate-900">{score}</p>
                <p className="text-slate-500 mt-2 text-lg">out of 900</p>
              </div>

              {/* Score Bar */}
              <div className="mt-6">
                <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
                  <span>300</span>
                  <span>900</span>
                </div>
                <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${scorePercent}%`, backgroundColor: health.color }}
                  />
                </div>
                <div className="flex justify-between mt-3 text-xs">
                  <span className="text-red-500 font-medium">Poor</span>
                  <span className="text-amber-500 font-medium">Fair</span>
                  <span className="text-blue-500 font-medium">Good</span>
                  <span className="text-emerald-500 font-medium">Excellent</span>
                </div>
              </div>
            </div>

            {/* Health Description */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-3">What this means</h3>
              <p className="text-slate-600 leading-relaxed">{health.desc}</p>
            </div>

            {/* Score Ranges Reference */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Score Ranges</h3>
              <div className="space-y-3">
                {Object.values(CREDIT_HEALTH).map((h) => (
                  <div key={h.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: h.color }} />
                      <span className="text-sm font-semibold text-slate-700">{h.label}</span>
                    </div>
                    <span className="text-sm text-slate-500">{h.range[0]} - {h.range[1]}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default CIBILDetailsPage;
