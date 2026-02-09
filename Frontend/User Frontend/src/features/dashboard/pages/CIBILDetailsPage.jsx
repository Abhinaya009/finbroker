/**
 * CIBIL Details Page
 * Comprehensive credit score information and breakdown
 * Professional corporate-ready finance application
 */

import React, { useMemo, useState } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, LineChart, Line
} from 'recharts';
import { 
  ShieldCheck, TrendingUp, AlertCircle, Info, Download, 
  Calendar, Target, Award, Zap, 
  Clock, RefreshCw, Activity, ArrowUp,
  HelpCircle, ChevronRight
} from 'lucide-react';
import { MOCK_CIBIL_HISTORY, MOCK_CREDIT_BREAKDOWN, CREDIT_HEALTH_INDICATORS } from '../../../constants/mockData';

const CIBILDetailsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState('6m');
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [showDetailsField, setShowDetailsField] = useState(false);
  const [consultationStatus, setConsultationStatus] = useState('idle');
  const [consultationErrors, setConsultationErrors] = useState({});
  const [consultationForm, setConsultationForm] = useState({
    reason: '',
    details: '',
    contactMethod: '',
    date: '',
    time: '',
    consent: false,
  });

  if (!user) return null;

  const getCreditHealthIndicator = (score) => {
    for (const [key, value] of Object.entries(CREDIT_HEALTH_INDICATORS)) {
      const [min, max] = value.scoreRange;
      if (score >= min && score <= max) {
        return value;
      }
    }
    return CREDIT_HEALTH_INDICATORS.POOR;
  };

  const creditHealth = getCreditHealthIndicator(user.cibilScore);

  // Action Handlers
  const handleDownloadReport = () => {
    alert('Downloading comprehensive CIBIL report...');
    console.log('Download CIBIL Report');
  };

  const handleViewRecommendations = () => {
    navigate('/recommendations');
  };

  const handleScheduleConsultation = () => {
    setConsultationOpen(true);
  };

  const userProfile = useMemo(
    () => ({
      name: user?.fullName || user?.name || 'FinBroker Client',
      email: user?.email || 'Not available',
      phone: user?.phone || 'Not available',
    }),
    [user]
  );

  const resetConsultationForm = () => {
    setConsultationForm({
      reason: '',
      details: '',
      contactMethod: '',
      date: '',
      time: '',
      consent: false,
    });
    setConsultationErrors({});
    setShowDetailsField(false);
    setConsultationStatus('idle');
  };

  const validateConsultation = () => {
    const errors = {};
    if (!consultationForm.reason) errors.reason = 'Please select a reason.';
    if (!consultationForm.contactMethod) errors.contactMethod = 'Select a contact method.';
    if (!consultationForm.date) errors.date = 'Pick a preferred date.';
    if (!consultationForm.time) errors.time = 'Pick a preferred time.';
    if (!consultationForm.consent) errors.consent = 'Consent is required to proceed.';
    return errors;
  };

  const handleConsultationSubmit = (event) => {
    event.preventDefault();
    const errors = validateConsultation();
    setConsultationErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setConsultationStatus('submitting');
    setTimeout(() => {
      setConsultationStatus('success');
      setTimeout(() => {
        setConsultationOpen(false);
        resetConsultationForm();
      }, 1200);
    }, 800);
  };

  const handleRefresh = () => {
    alert('Refreshing credit score data...');
    console.log('Refresh credit data');
  };

  const scoreComparison = [
    { range: '800-900', label: 'Excellent', percentage: 25, color: 'emerald' },
    { range: '750-799', label: 'Very Good', percentage: 30, color: 'green' },
    { range: '700-749', label: 'Good', percentage: 20, color: 'blue' },
    { range: '650-699', label: 'Fair', percentage: 15, color: 'amber' },
    { range: '<650', label: 'Poor', percentage: 10, color: 'red' },
  ];

  const faqs = [
    {
      q: 'How often is my CIBIL score updated?',
      a: 'Your CIBIL score is typically updated monthly based on credit activities reported by banks and financial institutions to the credit bureaus. However, the frequency can vary depending on when lenders report your data.',
    },
    {
      q: 'What is a good CIBIL score?',
      a: 'A CIBIL score of 750 and above is generally considered good and indicates strong creditworthiness. Scores between 700-749 are fair, while scores of 800+ are considered excellent and will give you access to the best loan terms and interest rates.',
    },
    {
      q: 'How long does negative information stay on my report?',
      a: 'Negative information like late payments, defaults, or bankruptcies typically remain on your credit report for 7 years from the date of first delinquency. However, their impact on your score decreases over time, especially if you maintain good credit habits.',
    },
    {
      q: 'Can I dispute errors on my credit report?',
        a: 'Yes, you have the right to dispute any inaccurate or incomplete information on your credit report. You can contact the credit bureau directly to start the dispute process. The credit bureau must investigate within 30 days and correct any verified errors.',
    },
    {
      q: 'What factors hurt my credit score the most?',
      a: 'The most damaging factors are: missing payments (35% impact), high credit utilization above 30% (30% impact), too many hard inquiries in a short period, closing old credit accounts, and any defaults or bankruptcies.',
    },
    {
      q: 'How can I improve my credit score quickly?',
        a: 'Pay all bills on time, reduce credit card balances below 30% utilization, don\'t close old credit accounts, avoid applying for multiple loans simultaneously, and regularly check your report for errors to ensure accuracy.',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header with Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-2xl flex items-center justify-center">
                <TrendingUp size={28} className="text-white" />
              </div>
              Credit Score Analysis
            </h1>
            <p className="text-slate-600 text-lg">Comprehensive breakdown of your CIBIL score and credit profile</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={handleDownloadReport}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl hover:from-emerald-700 hover:to-emerald-800 transition-all shadow-lg hover:shadow-xl font-bold"
            >
              <Download size={18} />
              Download Report
            </button>
            <button 
              onClick={handleRefresh}
              className="p-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <RefreshCw size={18} />
            </button>
          </div>
        </div>

        {/* Main Score Card - Hero Section */}
        <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 text-white rounded-3xl p-10 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Current Score */}
            <div className="text-center md:text-left">
              <div className="inline-block bg-white/10 backdrop-blur px-6 py-2 rounded-full text-sm font-bold mb-4 border border-white/20">
                Current Score
              </div>
              <div className="text-7xl font-bold mb-4 bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">
                {user.cibilScore}
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
                <div 
                  className="px-5 py-2 rounded-full font-bold text-sm border-2"
                  style={{ 
                    backgroundColor: `${creditHealth.color}20`, 
                    borderColor: creditHealth.color,
                    color: creditHealth.color 
                  }}
                >
                  {creditHealth.label} Standing
                </div>
              </div>
              <div className="flex items-center gap-2 text-emerald-300 text-lg font-semibold">
                <ArrowUp size={24} className="animate-bounce" />
                <span>+10 points this month</span>
              </div>
            </div>

            {/* Score Range Visualization */}
            <div className="md:border-l md:border-r md:border-white/20 px-8">
              <p className="text-indigo-200 text-sm font-bold mb-6 uppercase tracking-wider">Score Range Guide</p>
              <div className="space-y-4">
                {[
                  { label: 'Poor', range: '300-649', color: 'bg-red-400', width: '25%' },
                  { label: 'Fair', range: '650-749', color: 'bg-amber-400', width: '35%' },
                  { label: 'Good', range: '750-799', color: 'bg-blue-400', width: '50%' },
                  { label: 'Excellent', range: '800-900', color: 'bg-emerald-400', width: '100%' },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-2 font-semibold">
                      <span>{item.label}</span>
                      <span className="text-indigo-200">{item.range}</span>
                    </div>
                    <div className="h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur">
                      <div 
                        className={`h-full ${item.color} rounded-full transition-all duration-1000`} 
                        style={{ width: item.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats & Goals */}
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
                <div className="flex items-center gap-3 mb-2">
                  <Target size={20} className="text-emerald-300" />
                  <p className="text-indigo-200 text-sm font-bold">Target Score</p>
                </div>
                <p className="text-3xl font-bold">850</p>
                <p className="text-indigo-300 text-sm mt-2">+{850 - user.cibilScore} points to reach</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
                <div className="flex items-center gap-3 mb-2">
                  <Clock size={20} className="text-amber-300" />
                  <p className="text-indigo-200 text-sm font-bold">Time to Target</p>
                </div>
                <p className="text-3xl font-bold">6-8 months</p>
                <p className="text-indigo-300 text-sm mt-2">With consistent habits</p>
              </div>
            </div>
          </div>
        </div>

        {/* Improvement Tips */}
        <div className="bg-white rounded-3xl shadow-lg border-2 border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <Zap size={28} className="text-amber-500" />
            Personalized Improvement Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-2 border-emerald-300 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-200 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={24} className="text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">Payment History</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Keep making timely payments. Your current track record is excellent and contributes 35% to your score.
                  </p>
                  <div className="mt-3 inline-block bg-emerald-200 text-emerald-800 px-3 py-1 rounded-lg text-xs font-bold">
                    ✓ On Track
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-300 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-200 flex items-center justify-center flex-shrink-0">
                  <AlertCircle size={24} className="text-amber-700" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">Credit Utilization</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    You're using 35% of available credit. Try keeping it below 30% to boost your score further.
                  </p>
                  <div className="mt-3 inline-block bg-amber-200 text-amber-800 px-3 py-1 rounded-lg text-xs font-bold">
                    ⚠ Action Needed
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-200 flex items-center justify-center flex-shrink-0">
                  <TrendingUp size={24} className="text-blue-700" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">Diversify Credit</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Consider adding a secured credit card to improve your credit mix score and demonstrate responsible credit use.
                  </p>
                  <div className="mt-3 inline-block bg-blue-200 text-blue-800 px-3 py-1 rounded-lg text-xs font-bold">
                    💡 Recommended
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Historical Trend */}
        <div className="bg-white rounded-3xl shadow-lg border-2 border-slate-200 p-8">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <Activity size={28} className="text-indigo-600" />
              Score Trend (Last 7 Months)
            </h2>
            <div className="flex gap-2">
              {['3m', '6m', '1y', 'all'].map(period => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                    selectedPeriod === period
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {period.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_CIBIL_HISTORY}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false}
                  style={{ fontSize: '14px', fontWeight: 'bold' }}
                />
                <YAxis 
                  hide 
                  domain={[700, 800]} 
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '16px',
                    border: '2px solid #e2e8f0',
                    fontWeight: 'bold',
                  }}
                  labelStyle={{ color: '#1e293b', fontWeight: 'bold' }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#4f46e5"
                  strokeWidth={4}
                  dot={{ fill: '#4f46e5', r: 6, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 9, strokeWidth: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Score Comparison */}
        <div className="bg-white rounded-3xl shadow-lg border-2 border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <Target size={28} className="text-indigo-600" />
            How You Compare
          </h2>
          <p className="text-slate-600 mb-6">See where you stand compared to other borrowers in the market</p>
          <div className="space-y-4">
            {scoreComparison.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-32 flex-shrink-0">
                  <p className="text-sm font-bold text-slate-900">{item.range}</p>
                  <p className="text-xs text-slate-600">{item.label}</p>
                </div>
                <div className="flex-1">
                  <div className="h-8 bg-slate-100 rounded-full overflow-hidden relative">
                    <div
                      className={`h-full rounded-full flex items-center justify-end pr-3 bg-gradient-to-r ${
                        item.color === 'emerald' ? 'from-emerald-400 to-emerald-600' :
                        item.color === 'green' ? 'from-green-400 to-green-600' :
                        item.color === 'blue' ? 'from-blue-400 to-blue-600' :
                        item.color === 'amber' ? 'from-amber-400 to-amber-600' :
                        'from-red-400 to-red-600'
                      }`}
                      style={{ width: `${item.percentage * 4}%` }}
                    >
                      <span className="text-white text-xs font-bold">{item.percentage}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-3xl shadow-lg border-2 border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <HelpCircle size={28} className="text-indigo-600" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="border-2 border-slate-200 rounded-2xl overflow-hidden hover:border-indigo-300 transition-all"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 font-bold text-slate-900 hover:bg-slate-50 transition-colors text-left"
                >
                  <span className="text-lg pr-4">{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`}>
                    <ChevronRight className="text-indigo-600" size={20} style={{ transform: 'rotate(90deg)' }} />
                  </div>
                </button>
                {expandedFaq === idx && (
                  <div className="px-6 pb-6 text-slate-700 leading-relaxed bg-gradient-to-br from-slate-50 to-white border-t-2 border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-10 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <Award size={64} className="mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Want to Improve Your Credit Score?</h2>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              Get personalized recommendations and credit-building products tailored to your financial profile
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button 
                onClick={handleViewRecommendations}
                className="px-8 py-4 bg-white text-indigo-600 rounded-xl hover:bg-opacity-90 transition-all shadow-xl font-bold text-lg"
              >
                View Recommendations
              </button>
              <button 
                onClick={handleScheduleConsultation}
                className="px-8 py-4 bg-white/20 backdrop-blur text-white border-2 border-white rounded-xl hover:bg-white/30 transition-all font-bold text-lg"
              >
                Talk to Expert
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {consultationOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-200"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Consultation</p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">Talk to a credit expert</h2>
                  <p className="text-sm text-slate-500">We will align a personalized session for you.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setConsultationOpen(false);
                    resetConsultationForm();
                  }}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-white"
                >
                  Close
                </button>
              </div>

              <form onSubmit={handleConsultationSubmit} className="px-6 py-6 space-y-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Name</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{userProfile.name}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Email</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{userProfile.email}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Phone</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{userProfile.phone}</p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-900">Reason for consultation</label>
                  <select
                    value={consultationForm.reason}
                    onChange={(event) =>
                      setConsultationForm((prev) => ({ ...prev, reason: event.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  >
                    <option value="">Select a reason</option>
                    <option value="improve">Improve score</option>
                    <option value="loan">Loan eligibility</option>
                    <option value="cards">Credit card options</option>
                    <option value="error">Error correction</option>
                  </select>
                  {consultationErrors.reason && (
                    <p className="mt-2 text-xs font-semibold text-red-600">{consultationErrors.reason}</p>
                  )}
                </div>

                {!showDetailsField ? (
                  <button
                    type="button"
                    onClick={() => setShowDetailsField(true)}
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Add a brief description (optional)
                  </button>
                ) : (
                  <div>
                    <label className="text-sm font-semibold text-slate-900">Brief description</label>
                    <textarea
                      rows="3"
                      value={consultationForm.details}
                      onChange={(event) =>
                        setConsultationForm((prev) => ({ ...prev, details: event.target.value }))
                      }
                      placeholder="Share your concern or goal (optional)"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-semibold text-slate-900">Preferred contact method</label>
                    <div className="mt-2 flex gap-3">
                      {['Call', 'Video call'].map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() =>
                            setConsultationForm((prev) => ({ ...prev, contactMethod: method }))
                          }
                          className={`flex-1 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                            consultationForm.contactMethod === method
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                              : 'border-slate-200 text-slate-600 hover:border-indigo-200'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                    {consultationErrors.contactMethod && (
                      <p className="mt-2 text-xs font-semibold text-red-600">{consultationErrors.contactMethod}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-900">Available time slot</label>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      <input
                        type="date"
                        value={consultationForm.date}
                        onChange={(event) =>
                          setConsultationForm((prev) => ({ ...prev, date: event.target.value }))
                        }
                        className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                      <input
                        type="time"
                        value={consultationForm.time}
                        onChange={(event) =>
                          setConsultationForm((prev) => ({ ...prev, time: event.target.value }))
                        }
                        className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                    {(consultationErrors.date || consultationErrors.time) && (
                      <p className="mt-2 text-xs font-semibold text-red-600">
                        {consultationErrors.date || consultationErrors.time}
                      </p>
                    )}
                  </div>
                </div>

                <label className="flex items-start gap-3 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={consultationForm.consent}
                    onChange={(event) =>
                      setConsultationForm((prev) => ({ ...prev, consent: event.target.checked }))
                    }
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                  />
                  <span>I consent to be contacted by a FinBroker expert for this consultation.</span>
                </label>
                {consultationErrors.consent && (
                  <p className="text-xs font-semibold text-red-600">{consultationErrors.consent}</p>
                )}

                {consultationStatus === 'success' && (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                    Our expert will contact you at your preferred time.
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setConsultationOpen(false);
                      resetConsultationForm();
                    }}
                    className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={consultationStatus === 'submitting'}
                    className={`rounded-xl px-5 py-3 text-sm font-semibold text-white ${
                      consultationStatus === 'submitting'
                        ? 'bg-slate-400'
                        : 'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    {consultationStatus === 'submitting' ? 'Submitting...' : 'Schedule Consultation'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};

export default CIBILDetailsPage;
