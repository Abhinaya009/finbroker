import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, TrendingDown, Heart, RefreshCw, Clock, Target } from 'lucide-react';
import { retentionMetrics, churnReasons, reactivationOpportunities } from '../../data/customerInsightsData';

export default function RetentionAnalysis({ selectedSegment, timeRange }) {
  const baseMetrics = retentionMetrics[selectedSegment] || retentionMetrics.all;
  const rangeShift = {
    '7d': -0.4,
    '30d': 0,
    '90d': 0.3,
    '12m': 0.6,
  }[timeRange] || 0;
  const metrics = {
    ...baseMetrics,
    churnRate: Math.max(0, baseMetrics.churnRate + rangeShift),
    retentionRate: Math.min(100, Math.max(0, baseMetrics.retentionRate - rangeShift)),
    reactivationRate: Math.max(0, baseMetrics.reactivationRate + rangeShift),
  };

  // Retention trend data
  const retentionTrend = [
    { month: 'Jan', retention: 96.2, churn: 3.8, atRisk: 12 },
    { month: 'Feb', retention: 96.5, churn: 3.5, atRisk: 11 },
    { month: 'Mar', retention: 96.8, churn: 3.2, atRisk: 10 },
    { month: 'Apr', retention: 96.9, churn: 3.1, atRisk: 9 },
    { month: 'May', retention: 97.3, churn: 2.7, atRisk: 8 },
    { month: 'Jun', retention: 97.7, churn: 2.3, atRisk: 7 },
  ];

  const getTrendData = () => {
    const rangeFactor = {
      '7d': 0.95,
      '30d': 1,
      '90d': 1.03,
      '12m': 1.07,
    }[timeRange] || 1;
    if (selectedSegment === 'highValue') {
      return retentionTrend.map(d => ({
        ...d,
        retention: (d.retention + 2.5) * rangeFactor,
        churn: Math.max(0, (d.churn - 2.5) * rangeFactor),
        atRisk: Math.max(0, Math.round((d.atRisk - 5) * rangeFactor))
      }));
    }
    if (selectedSegment === 'active') {
      return retentionTrend.map(d => ({
        ...d,
        retention: (d.retention + 1.1) * rangeFactor,
        churn: Math.max(0, (d.churn - 1.1) * rangeFactor),
        atRisk: Math.max(0, Math.round((d.atRisk - 3) * rangeFactor))
      }));
    }
    if (selectedSegment === 'dormant') {
      return retentionTrend.map(d => ({
        ...d,
        retention: Math.max(0, (d.retention - 13.5) * rangeFactor),
        churn: (d.churn + 13.5) * rangeFactor,
        atRisk: Math.round((d.atRisk + 8) * rangeFactor)
      }));
    }
    if (selectedSegment === 'atrisk') {
      return retentionTrend.map(d => ({
        ...d,
        retention: Math.max(0, (d.retention - 16.2) * rangeFactor),
        churn: (d.churn + 16.2) * rangeFactor,
        atRisk: Math.round((d.atRisk + 10) * rangeFactor)
      }));
    }
    return retentionTrend.map((d) => ({
      ...d,
      retention: d.retention * rangeFactor,
      churn: d.churn * rangeFactor,
      atRisk: Math.round(d.atRisk * rangeFactor),
    }));
  };

  const trendData = getTrendData();

  // Churn data
  const churnData = [
    { reason: 'Better rates', value: 28 },
    { reason: 'Poor service', value: 22 },
    { reason: 'Limited products', value: 18 },
    { reason: 'High fees', value: 16 },
    { reason: 'App issues', value: 10 },
    { reason: 'Other', value: 6 },
  ];

  return (
    <div className="space-y-6">
      {/* Key Retention Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-600">Retention Rate</p>
            <Heart size={16} className={metrics.retentionRate > 95 ? 'text-green-500' : 'text-red-500'} />
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.retentionRate}%</p>
          <p className="text-xs text-gray-500 mt-2">of customers retained</p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-600">Churn Rate</p>
            <TrendingDown size={16} className="text-red-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.churnRate}%</p>
          <p className="text-xs text-gray-500 mt-2">monthly churn</p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-600">Avg Lifespan</p>
            <Clock size={16} className="text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.avgCustomerLifespan}y</p>
          <p className="text-xs text-gray-500 mt-2">years as customer</p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-600">Reactivation Rate</p>
            <RefreshCw size={16} className="text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.reactivationRate}%</p>
          <p className="text-xs text-gray-500 mt-2">dormant recovered</p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-600">Onboarding Success</p>
            <Target size={16} className="text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.onboardingSuccess}%</p>
          <p className="text-xs text-gray-500 mt-2">new users activated</p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-600">Time to Churn</p>
            <AlertTriangle size={16} className="text-orange-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.avgChurnTime}m</p>
          <p className="text-xs text-gray-500 mt-2">months of inactivity</p>
        </div>
      </div>

      {/* Retention Trend */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Retention Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip formatter={(value) => `${value}%`} />
            <Legend />
            <Line
              type="monotone"
              dataKey="retention"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ fill: '#10b981', r: 4 }}
              name="Retention Rate"
            />
            <Line
              type="monotone"
              dataKey="churn"
              stroke="#ef4444"
              strokeWidth={2}
              dot={{ fill: '#ef4444', r: 4 }}
              name="Churn Rate"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Churn Reasons */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Churn Reasons</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={churnData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="reason" type="category" stroke="#6b7280" width={110} />
              <Tooltip formatter={(value) => `${value}%`} />
              <Bar dataKey="value" fill="#ef4444" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Churn Reason Details */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Churn Analysis</h3>
          <div className="space-y-3">
            {churnReasons.map((item, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-900">{item.reason}</p>
                  <span className="text-xs font-bold text-red-600">{item.percentage}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="bg-red-500 h-2 rounded-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-600">{item.count.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reactivation Opportunities */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Reactivation Opportunities</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reactivationOpportunities.map((opp, idx) => (
            <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{opp.segment}</h4>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                  {opp.count.toLocaleString()}
                </span>
              </div>

              <div className="mb-3 p-2 bg-green-50 rounded">
                <p className="text-sm text-gray-600">Potential Value</p>
                <p className="text-lg font-bold text-green-600">{opp.potentialValue}</p>
              </div>

              <p className="text-sm text-gray-700 mb-3">{opp.strategy}</p>

              <button className="w-full py-2 px-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition text-sm font-medium">
                View Campaign
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* At-Risk Segments Alert */}
      {selectedSegment !== 'highValue' && selectedSegment !== 'active' && (
        <div className="bg-red-50 rounded-lg p-6 border border-red-200 flex items-start gap-4">
          <AlertTriangle className="text-red-600 flex-shrink-0 mt-1" size={20} />
          <div>
            <h4 className="font-semibold text-red-900 mb-2">High Risk Segment</h4>
            <p className="text-sm text-red-800 mb-3">
              {selectedSegment === 'dormant'
                ? 'This segment has high churn risk (15.8%). Immediate reactivation campaigns recommended.'
                : 'This segment shows concerning churn indicators (18.5%). Personalized retention strategies required.'}
            </p>
            <button className="text-sm font-semibold text-red-600 hover:text-red-800">
              View Retention Strategy →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
