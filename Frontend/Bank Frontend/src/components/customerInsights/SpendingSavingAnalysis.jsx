import React from 'react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ArrowUpRight, ArrowDownLeft, PiggyBank, TrendingUp } from 'lucide-react';
import { spendingBehavior } from '../../data/customerInsightsData';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#14b8a6', '#f97316', '#6366f1'];

export default function SpendingSavingAnalysis({ selectedSegment, timeRange }) {
  const rangeFactor = {
    '7d': 0.8,
    '30d': 1,
    '90d': 1.1,
    '12m': 1.25,
  }[timeRange] || 1;
  const behavior = spendingBehavior[selectedSegment] || spendingBehavior.all;
  const adjustedSavingsRate = behavior.savingsRate + (timeRange === '12m' ? 1.2 : timeRange === '7d' ? -0.6 : 0);
  const categories = behavior.categories.map((category) => ({
    ...category,
    amount: Math.round(category.amount * rangeFactor),
  }));

  // Prepare data for pie chart
  const pieData = categories.map(cat => ({
    name: cat.name,
    value: cat.percentage
  }));

  // Top 5 categories
  const topCategories = [...categories]
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  // Savings vs Spending trend
  const monthlyTrend = [
    { month: 'Jan', spending: 7200000, savings: 900000, savingRate: 11.1 },
    { month: 'Feb', spending: 7450000, savings: 980000, savingRate: 11.6 },
    { month: 'Mar', spending: 7850000, savings: 1120000, savingRate: 12.5 },
    { month: 'Apr', spending: 7650000, savings: 1050000, savingRate: 12.1 },
    { month: 'May', spending: 8100000, savings: 1280000, savingRate: 13.7 },
    { month: 'Jun', spending: 8175000, savings: 1325000, savingRate: 13.9 },
  ];

  const getTrendData = () => {
    if (selectedSegment === 'highValue') {
      return monthlyTrend.map(d => ({
        ...d,
        spending: d.spending * 2.05,
        savings: d.savings * 3,
        savingRate: 22
      }));
    }
    if (selectedSegment === 'active') {
      return monthlyTrend.map(d => ({
        ...d,
        spending: d.spending * 0.85,
        savings: d.savings * 0.8,
        savingRate: 14
      }));
    }
    if (selectedSegment === 'dormant') {
      return monthlyTrend.map(d => ({
        ...d,
        spending: d.spending * 0.1,
        savings: d.savings * 0.04,
        savingRate: 5.5
      }));
    }
    if (selectedSegment === 'atrisk') {
      return monthlyTrend.map(d => ({
        ...d,
        spending: d.spending * 0.2,
        savings: d.savings * 0.05,
        savingRate: 3
      }));
    }
    return monthlyTrend;
  };

  const trendData = getTrendData().map((d) => ({
    ...d,
    spending: d.spending * rangeFactor,
    savings: d.savings * rangeFactor,
  }));

  const formatCurrency = (value) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(1)}Cr`;
    }
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    }
    return `₹${(value / 1000).toFixed(0)}K`;
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-600">Monthly Spend</p>
            <ArrowDownLeft size={16} className="text-red-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(behavior.avgMonthlySpend * rangeFactor)}</p>
          <p className="text-xs text-gray-500 mt-2">Average per customer</p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-600">Monthly Savings</p>
            <ArrowUpRight size={16} className="text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(behavior.avgMonthlySavings * rangeFactor)}</p>
          <p className="text-xs text-gray-500 mt-2">Average per customer</p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-600">Savings Rate</p>
            <PiggyBank size={16} className="text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{adjustedSavingsRate.toFixed(1)}%</p>
          <p className="text-xs text-gray-500 mt-2">% of income saved</p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-600">Spending Trend</p>
            <TrendingUp size={16} className={adjustedSavingsRate > 15 ? 'text-green-500' : 'text-red-500'} />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {adjustedSavingsRate > 15 ? '+' : ''}{adjustedSavingsRate > 15 ? 3 : -2}%
          </p>
          <p className="text-xs text-gray-500 mt-2">YoY change</p>
        </div>
      </div>

      {/* Spending vs Savings Trend */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending vs Savings Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Legend />
            <Bar dataKey="spending" fill="#ef4444" name="Spending" radius={[8, 8, 0, 0]} />
            <Bar dataKey="savings" fill="#10b981" name="Savings" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Spending Distribution */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Categories */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Spending Categories</h3>
          <div className="space-y-3">
            {topCategories.map((cat, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: COLORS[categories.indexOf(cat) % COLORS.length] }}
                    ></div>
                    <p className="text-sm font-medium text-gray-900">{cat.name}</p>
                  </div>
                  <p className="text-xs text-gray-500">{cat.percentage}% of spending</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{formatCurrency(cat.amount)}</p>
                  <span className={`text-xs font-semibold ${cat.trend > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {cat.trend > 0 ? '+' : ''}{cat.trend}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Behavioral Insights */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Financial Behavior Insights</h4>
        <ul className="space-y-2 text-sm text-gray-700">
          {selectedSegment === 'highValue' && (
            <>
              <li>• High-value customers show strong investment orientation (24% to savings & investments)</li>
              <li>• Premium discretionary spending on shopping and entertainment (17% combined)</li>
              <li>• Consistent spending patterns across all categories with 23.8% savings rate</li>
            </>
          )}
          {selectedSegment === 'active' && (
            <>
              <li>• Active users maintain balanced spending across essential and discretionary categories</li>
              <li>• 15.3% savings rate indicates healthy financial habits</li>
              <li>• Higher engagement with mobile and digital banking features</li>
            </>
          )}
          {selectedSegment === 'dormant' && (
            <>
              <li>• Very low savings rate (5.9%) suggests financial stress or lack of engagement</li>
              <li>• Majority spending on essentials (income, utilities, food)</li>
              <li>• Minimal investment activity - immediate intervention opportunity</li>
            </>
          )}
          {selectedSegment === 'atrisk' && (
            <>
              <li>• Declining spending trends indicate reduced financial activity</li>
              <li>• Low savings rate (3.8%) with focus on immediate needs</li>
              <li>• Downward trend in discretionary spending - risk of account closure</li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
}
