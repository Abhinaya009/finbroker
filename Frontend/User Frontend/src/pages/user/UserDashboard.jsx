/**
 * User Dashboard Page
 * Main landing page for authenticated users
 * Displays credit health and high-level user overview
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { CreditCard, ShieldCheck, ArrowUpRight, Hash, IndianRupee, Sparkles, TrendingUp, User, AlertCircle, Briefcase, Calendar, Percent, Wallet, Gift, Clock, PiggyBank } from 'lucide-react';
import {
  MOCK_CIBIL_HISTORY,
  CREDIT_HEALTH_INDICATORS,
} from '../../constants/mockData';

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const displayName = user.fullName || user.name || 'Client';

  // Get credit health indicator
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

  // Calculate profile completion percentage
  const completionPercent = React.useMemo(() => {
    const fields = [
      user.fullName,
      user.phone,
      user.gender,
      user.occupation,
      user.income,
      user.interests?.length,
      user.kycImageUrl,
    ];
    const completed = fields.filter((value) => !!value).length;
    return Math.round((completed / fields.length) * 100);
  }, [user]);

  // Calculate additional financial metrics
  // Temporary dummy data - Will be replaced with API response from backend
  const creditUtilization = user.cibilScore > 750 ? 32 : user.cibilScore > 700 ? 45 : 65;
  const availableCredit = Math.round((user.income || user.salary || 300000) * 0.3 / 1000) * 1000;
  const savingsRate = user.monthlyEMI > 0 
    ? Math.max(0, Math.round((((user.salary || user.income || 0) / 12) - user.monthlyEMI) / ((user.salary || user.income || 0) / 12) * 100))
    : 22;
  const accountAge = 3.5; // years - will come from backend
  const rewardPoints = Math.round(user.cibilScore * 15 + (user.existingLoans || 0) * 1000);
  const nextEMIDate = new Date('2026-02-15');
  const formatDate = (date) => {
    const options = { day: 'numeric', month: 'short' };
    return date.toLocaleDateString('en-GB', options);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Welcome back, <span className="text-indigo-600">{displayName}</span>
            </h1>
            <p className="text-slate-500 mt-2">Your financial overview is ready for review.</p>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div onClick={() => navigate('/cibil-details')} className="cursor-pointer transition-transform hover:scale-105">
            <StatCard
              title="CIBIL Score"
              value={user.cibilScore}
              icon={<ShieldCheck size={24} />}
              trend={{ value: 1.2, isPositive: true }}
              color="bg-indigo-600"
              suffix=""
              description={`${creditHealth.label} Standing`}
            />
          </div>

          <div onClick={() => navigate('/services')} className="cursor-pointer transition-transform hover:scale-105">
            <StatCard
              title="Active Services"
              value={user.existingLoans || 2}
              icon={<Briefcase size={24} />}
              trend={{ value: 0.5, isPositive: true }}
              color="bg-emerald-600"
              description="Applied financial services"
            />
          </div>

          <StatCard
            title="Monthly EMI"
            value="₹"
            prefix=""
            suffix=""
            icon={<ArrowUpRight size={24} />}
            trend={{ value: 2.3, isPositive: false }}
            color="bg-rose-600"
            description="EMI Repayment"
          >
            <span className="text-3xl font-bold text-slate-900">{(user.monthlyEMI / 1000).toFixed(1)}K</span>
          </StatCard>

          <div onClick={() => navigate('/complaints')} className="cursor-pointer transition-transform hover:scale-105">
            <StatCard
              title="Pending Complaints"
              value={user.pendingComplaints || 2}
              icon={<AlertCircle size={24} />}
              trend={{ value: 1.0, isPositive: false }}
              color="bg-amber-600"
              description="Issues awaiting resolution"
            />
          </div>
        </div>

        {/* Quick Actions Section - Drive Engagement */}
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
              <p className="text-indigo-100 text-sm font-medium mb-4">
                AI-powered suggestions tailored for you
              </p>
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
              <p className="text-emerald-100 text-sm font-medium mb-4">
                500+ products from 18+ banks
              </p>
              <div className="flex items-center gap-2 text-sm font-bold">
                <span>Shop Now</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          </button>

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
                {completionPercent}% done • Unlock premium offers
              </p>
              <div className="flex items-center gap-2 text-sm font-bold">
                <span>Finish Setup</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          </button>
        </div>

        {/* Advanced Financial Insights - Full Width */}
        <div className="bg-slate-900 p-8 rounded-[32px] text-white relative overflow-hidden shadow-xl">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest mb-8 flex items-center gap-2">
              <Sparkles size={16} /> Financial Insights
            </h3>
            
            {/* Grid Layout: 3 columns on each side for larger screens */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-6">
              {/* Left Column */}
              <div className="space-y-6">
                {[
                  {
                    label: 'Credit Utilization',
                    val: `${creditUtilization}%`,
                    icon: <Percent size={16} className="text-cyan-400" />,
                    status: creditUtilization < 30 ? 'excellent' : creditUtilization < 50 ? 'good' : 'high',
                  },
                  {
                    label: 'Available Credit',
                    val: `₹${(availableCredit / 1000).toFixed(0)}K`,
                    icon: <Wallet size={16} className="text-emerald-400" />,
                  },
                  {
                    label: 'Next EMI Due',
                    val: user.monthlyEMI > 0 ? formatDate(nextEMIDate) : 'No EMI',
                    icon: <Calendar size={16} className="text-amber-400" />,
                  },
                ].map((stat, index) => (
                  <div key={index} className="flex justify-between items-center group hover:bg-slate-800/50 -mx-4 px-4 py-3 rounded-xl transition-all">
                    <span className="text-slate-400 text-sm flex items-center gap-2 font-medium">
                      {stat.icon} {stat.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">{stat.val}</span>
                      {stat.status && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            stat.status === 'excellent'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : stat.status === 'good'
                              ? 'bg-cyan-500/20 text-cyan-400'
                              : 'bg-amber-500/20 text-amber-400'
                          }`}
                        >
                          {stat.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {[
                  {
                    label: 'Savings Rate',
                    val: `${savingsRate}%`,
                    icon: <PiggyBank size={16} className="text-purple-400" />,
                    status: savingsRate > 20 ? 'excellent' : savingsRate > 10 ? 'good' : 'low',
                  },
                  {
                    label: 'Account Age',
                    val: `${accountAge} years`,
                    icon: <Clock size={16} className="text-indigo-400" />,
                  },
                  {
                    label: 'Reward Points',
                    val: rewardPoints.toLocaleString(),
                    icon: <Gift size={16} className="text-rose-400" />,
                  },
                ].map((stat, index) => (
                  <div key={index} className="flex justify-between items-center group hover:bg-slate-800/50 -mx-4 px-4 py-3 rounded-xl transition-all">
                    <span className="text-slate-400 text-sm flex items-center gap-2 font-medium">
                      {stat.icon} {stat.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">{stat.val}</span>
                      {stat.status && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            stat.status === 'excellent'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : stat.status === 'good'
                              ? 'bg-cyan-500/20 text-cyan-400'
                              : 'bg-amber-500/20 text-amber-400'
                          }`}
                        >
                          {stat.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-8">
          {/* Credit Score Trend Chart */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Credit Score Trend</h2>
                <p className="text-slate-500 text-sm mt-1">Last 7 months performance</p>
              </div>
              <div className="flex gap-2">
                <span
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: `${creditHealth.color}20`,
                    color: creditHealth.color,
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: creditHealth.color }}
                  />
                  {creditHealth.label} Standing
                </span>
              </div>
            </div>

            {/* Chart */}
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_CIBIL_HISTORY}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis hide domain={[700, 800]} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                      backgroundColor: '#ffffff',
                    }}
                    labelStyle={{ fontWeight: 'bold', marginBottom: '4px', color: '#1e293b' }}
                    formatter={(value) => [`${value}`, 'Score']}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#4f46e5"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorScore)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Insights Footer */}
            <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-slate-500 font-medium">Current Score</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{user.cibilScore}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Monthly Change</p>
                <p className="text-2xl font-bold text-emerald-600 mt-1">+10</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Target Score</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">850</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UserDashboard;
