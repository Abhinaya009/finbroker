/**
 * CIBIL Details Page
 * Comprehensive credit score information and breakdown
 * Professional corporate-ready finance application
 */

import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { 
  ShieldCheck, TrendingUp, AlertCircle, Info, Download, 
  FileText, Bell, Calendar, Target, Award, Zap, 
  CheckCircle, XCircle, Clock, Eye, RefreshCw,
  CreditCard, IndianRupee, Activity, ArrowUp, ArrowDown,
  HelpCircle, Lock, Sparkles, ChevronRight
} from 'lucide-react';
import { MOCK_CIBIL_HISTORY, MOCK_CREDIT_BREAKDOWN, CREDIT_HEALTH_INDICATORS } from '../../constants/mockData';

const CIBILDetailsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState('6m');
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedFaq, setExpandedFaq] = useState(null);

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

  const handleRequestFullReport = () => {
    alert('Redirecting to request full detailed CIBIL report...');
    console.log('Request Full Report');
  };

  const handleDisputeError = () => {
    alert('Opening dispute form for credit report errors...');
    console.log('Dispute Error');
  };

  const handleMonitorCredit = () => {
    alert('Enabling credit monitoring alerts...');
    console.log('Monitor Credit');
  };

  const handleScoreSimulator = () => {
    alert('Opening credit score simulator...');
    console.log('Score Simulator');
  };

  const handleImprovementPlan = () => {
    alert('Generating personalized credit improvement plan...');
    console.log('Improvement Plan');
  };

  const handleViewRecommendations = () => {
    navigate('/recommendations');
  };

  const handleScheduleConsultation = () => {
    alert('Scheduling consultation with credit advisor...');
    console.log('Schedule Consultation');
  };

  const handleRefresh = () => {
    alert('Refreshing credit score data...');
    console.log('Refresh credit data');
  };

  // Data
  const breakdownData = [
    { category: 'Payment History', score: MOCK_CREDIT_BREAKDOWN.paymentHistory, weight: '35%', color: '#10b981' },
    { category: 'Credit Utilization', score: MOCK_CREDIT_BREAKDOWN.creditUtilization, weight: '30%', color: '#f59e0b' },
    { category: 'Credit Mix', score: MOCK_CREDIT_BREAKDOWN.creditMix, weight: '15%', color: '#6366f1' },
    { category: 'Account Age', score: MOCK_CREDIT_BREAKDOWN.accountAge, weight: '10%', color: '#8b5cf6' },
    { category: 'Inquiries', score: MOCK_CREDIT_BREAKDOWN.inquiries, weight: '10%', color: '#ec4899' },
  ];

  const pieData = breakdownData.map(item => ({
    name: item.category,
    value: parseInt(item.weight),
    color: item.color
  }));

  const COLORS = ['#10b981', '#f59e0b', '#6366f1', '#8b5cf6', '#ec4899'];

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
      a: 'Yes, you have the right to dispute any inaccurate or incomplete information on your credit report. Click the "Dispute Error" button above to start the process. The credit bureau must investigate within 30 days and correct any verified errors.',
    },
    {
      q: 'What factors hurt my credit score the most?',
      a: 'The most damaging factors are: missing payments (35% impact), high credit utilization above 30% (30% impact), too many hard inquiries in a short period, closing old credit accounts, and any defaults or bankruptcies.',
    },
    {
      q: 'How can I improve my credit score quickly?',
      a: 'Pay all bills on time, reduce credit card balances below 30% utilization, don\'t close old credit accounts, avoid applying for multiple loans simultaneously, and regularly check your report for errors. Use our Credit Score Simulator to see projected improvements.',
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
              onClick={handleMonitorCredit}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-lg hover:shadow-xl font-bold"
            >
              <Bell size={18} />
              Monitor Credit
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

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={handleRequestFullReport}
            className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6 rounded-2xl hover:shadow-xl transition-all group"
          >
            <FileText size={32} className="mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-bold text-lg">Full Report</p>
            <p className="text-blue-100 text-sm mt-1">Detailed analysis</p>
          </button>
          <button 
            onClick={handleScoreSimulator}
            className="bg-gradient-to-br from-purple-500 to-purple-700 text-white p-6 rounded-2xl hover:shadow-xl transition-all group"
          >
            <Sparkles size={32} className="mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-bold text-lg">Simulator</p>
            <p className="text-purple-100 text-sm mt-1">See projections</p>
          </button>
          <button 
            onClick={handleDisputeError}
            className="bg-gradient-to-br from-amber-500 to-amber-700 text-white p-6 rounded-2xl hover:shadow-xl transition-all group"
          >
            <AlertCircle size={32} className="mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-bold text-lg">Dispute</p>
            <p className="text-amber-100 text-sm mt-1">Report errors</p>
          </button>
          <button 
            onClick={handleImprovementPlan}
            className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white p-6 rounded-2xl hover:shadow-xl transition-all group"
          >
            <Award size={32} className="mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-bold text-lg">Improve</p>
            <p className="text-emerald-100 text-sm mt-1">Action plan</p>
          </button>
        </div>

        {/* Score Breakdown Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Factors Breakdown */}
          <div className="bg-white rounded-3xl shadow-lg border-2 border-slate-200 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Activity size={28} className="text-indigo-600" />
              Score Factors Breakdown
            </h2>
            <div className="space-y-5">
              {breakdownData.map((item, idx) => (
                <div key={idx} className="pb-5 border-b-2 border-slate-100 last:border-0">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-base font-bold text-slate-900">{item.category}</span>
                      <span className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-600 rounded-lg">
                        {item.weight}
                      </span>
                    </div>
                    <span className="text-2xl font-bold text-indigo-600">{item.score}/100</span>
                  </div>
                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ 
                        width: `${item.score}%`,
                        background: `linear-gradient(90deg, ${item.color}, ${item.color}dd)`
                      }}
                    />
                  </div>
                  <p className="text-sm text-slate-600 mt-2">
                    {item.score >= 80 ? 'Excellent' : item.score >= 60 ? 'Good' : 'Needs improvement'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Weight Distribution Pie Chart */}
          <div className="bg-white rounded-3xl shadow-lg border-2 border-slate-200 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Target size={28} className="text-indigo-600" />
              Factor Weight Distribution
            </h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {pieData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm font-semibold text-slate-700">{item.name}</span>
                </div>
              ))}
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
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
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
    </DashboardLayout>
  );
};

export default CIBILDetailsPage;
