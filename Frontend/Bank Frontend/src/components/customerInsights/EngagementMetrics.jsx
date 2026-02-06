import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { engagementPatterns } from '../../data/customerInsightsData';

export default function EngagementMetrics({ selectedSegment, timeRange }) {
  const patterns = engagementPatterns[selectedSegment] || engagementPatterns.all;
  const rangeFactor = {
    '7d': 0.9,
    '30d': 1,
    '90d': 1.05,
    '12m': 1.12,
  }[timeRange] || 1;

  // Monthly engagement trend data
  const monthlyTrendData = [
    { month: 'Jan', engagement: 72, activeUsers: 82, loginFreq: 18 },
    { month: 'Feb', engagement: 75, activeUsers: 85, loginFreq: 19 },
    { month: 'Mar', engagement: 78, activeUsers: 87, loginFreq: 20 },
    { month: 'Apr', engagement: 76, activeUsers: 86, loginFreq: 19 },
    { month: 'May', engagement: 80, activeUsers: 89, loginFreq: 21 },
    { month: 'Jun', engagement: 82, activeUsers: 91, loginFreq: 22 },
  ];

  const getMonthlyData = () => {
    if (selectedSegment === 'highValue') {
      return monthlyTrendData.map((d) => ({
        ...d,
        engagement: (d.engagement + 15) * rangeFactor,
        activeUsers: Math.min(100, (d.activeUsers + 8) * rangeFactor),
      }));
    }
    if (selectedSegment === 'active') {
      return monthlyTrendData.map((d) => ({
        ...d,
        engagement: (d.engagement + 5) * rangeFactor,
        activeUsers: Math.min(100, (d.activeUsers + 3) * rangeFactor),
      }));
    }
    if (selectedSegment === 'dormant') {
      return monthlyTrendData.map((d) => ({
        ...d,
        engagement: Math.max(0, (d.engagement - 45) * rangeFactor),
        activeUsers: Math.max(0, (d.activeUsers - 60) * rangeFactor),
        loginFreq: Math.max(0, (d.loginFreq - 14) * rangeFactor),
      }));
    }
    if (selectedSegment === 'atrisk') {
      return monthlyTrendData.map((d) => ({
        ...d,
        engagement: Math.max(0, (d.engagement - 30) * rangeFactor),
        activeUsers: Math.max(0, (d.activeUsers - 40) * rangeFactor),
        loginFreq: Math.max(0, (d.loginFreq - 10) * rangeFactor),
      }));
    }
    return monthlyTrendData.map((d) => ({
      ...d,
      engagement: d.engagement * rangeFactor,
      activeUsers: Math.min(100, d.activeUsers * rangeFactor),
      loginFreq: d.loginFreq * rangeFactor,
    }));
  };

  const trendData = getMonthlyData();

  return (
    <div className="space-y-6">
      {/* Engagement Trend */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Engagement Trend</h3>
          <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">Last 6 Months</span>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="engagement"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6 }}
              name="Engagement Score"
            />
            <Line
              type="monotone"
              dataKey="activeUsers"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ fill: '#10b981', r: 4 }}
              activeDot={{ r: 6 }}
              name="% Active Users"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Product Usage */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Product Usage Patterns</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={patterns} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" stroke="#6b7280" />
            <YAxis dataKey="category" type="category" stroke="#6b7280" width={120} />
            <Tooltip />
            <Bar dataKey="usage" fill="#3b82f6" radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Product Trend Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {patterns.map((product, idx) => (
          <div key={idx} className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">{product.category}</h4>
              <div className="flex items-center gap-1">
                {product.trend > 0 ? (
                  <TrendingUp size={16} className="text-green-500" />
                ) : (
                  <TrendingDown size={16} className="text-red-500" />
                )}
                <span
                  className={`text-sm font-semibold ${
                    product.trend > 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {product.trend > 0 ? '+' : ''}{product.trend}%
                </span>
              </div>
            </div>

            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs text-gray-600 mb-1">Current Usage</p>
                <p className="text-2xl font-bold text-gray-900">{product.usage}%</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-t from-blue-500 to-blue-300 rounded-lg opacity-20"></div>
            </div>

            <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${product.usage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Engagement Stats */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
        <h4 className="text-sm font-semibold text-gray-900 mb-4">Key Engagement Insights</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-gray-600 mb-1">Average Monthly Login</p>
            <p className="text-2xl font-bold text-blue-600">
              {selectedSegment === 'highValue' ? '42x' : selectedSegment === 'active' ? '18x' : selectedSegment === 'dormant' ? '1x' : '8x'}
            </p>
            <p className="text-xs text-gray-500 mt-1">times/month</p>
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-1">Products per Customer</p>
            <p className="text-2xl font-bold text-blue-600">
              {selectedSegment === 'highValue' ? '4.2' : selectedSegment === 'active' ? '2.8' : selectedSegment === 'dormant' ? '0.5' : '1.2'}
            </p>
            <p className="text-xs text-gray-500 mt-1">avg products</p>
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-1">Mobile vs Desktop</p>
            <p className="text-2xl font-bold text-blue-600">
              {selectedSegment === 'highValue' ? '78%' : selectedSegment === 'active' ? '72%' : selectedSegment === 'dormant' ? '35%' : '62%'}
            </p>
            <p className="text-xs text-gray-500 mt-1">mobile usage</p>
          </div>
        </div>
      </div>
    </div>
  );
}
