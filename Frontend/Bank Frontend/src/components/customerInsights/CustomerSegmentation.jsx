import React from 'react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { Crown, Zap, AlertCircle, Users } from 'lucide-react';
import { customerMetrics } from '../../data/customerInsightsData';

const segmentIcons = {
  all: Users,
  highValue: Crown,
  active: Zap,
  dormant: AlertCircle,
  atrisk: AlertCircle,
};

const segmentColors = {
  all: '#6366f1',
  highValue: '#3b82f6',
  active: '#10b981',
  dormant: '#f59e0b',
  atrisk: '#ef4444',
};

export default function CustomerSegmentation({ selectedSegment, onSegmentChange, timeRange }) {
  const metrics = customerMetrics;
  const rangeMultiplier = {
    '7d': 0.72,
    '30d': 1,
    '90d': 1.08,
    '12m': 1.2,
  }[timeRange] || 1;

  const segmentData = [
    { name: 'High-Value', value: Math.round(metrics.highValue.totalCustomers * rangeMultiplier), key: 'highValue' },
    { name: 'Active', value: Math.round(metrics.active.totalCustomers * rangeMultiplier), key: 'active' },
    { name: 'At-Risk', value: Math.round(metrics.atrisk.totalCustomers * rangeMultiplier), key: 'atrisk' },
    { name: 'Dormant', value: Math.round(metrics.dormant.totalCustomers * rangeMultiplier), key: 'dormant' },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#ef4444', '#f59e0b'];

  const getSegmentMetrics = (segment) => {
    const data = metrics[segment];
    return [
      { label: 'Total Customers', value: data.totalCustomers.toLocaleString(), icon: 'Users' },
      { label: 'Active', value: `${((data.activeCustomers / data.totalCustomers) * 100).toFixed(1)}%`, icon: 'Zap' },
      { label: 'Churn Rate', value: `${data.churnRate}%`, icon: 'TrendingDown' },
      { label: 'Avg Engagement', value: `${data.avgEngagementScore}/10`, icon: 'Activity' },
    ];
  };

  const getDetailedSegments = () => {
    return [
      {
        key: 'highValue',
        label: 'High-Value',
        color: '#3b82f6',
        icon: Crown,
        count: Math.round(metrics.highValue.totalCustomers * rangeMultiplier),
        percentage: ((metrics.highValue.totalCustomers / metrics.all.totalCustomers) * 100).toFixed(1),
        ltv: `₹${(metrics.highValue.avgLifetimeValue / 100000).toFixed(1)}L`,
        satisfaction: `${metrics.highValue.avgSatisfaction}/10`,
      },
      {
        key: 'active',
        label: 'Active Users',
        color: '#10b981',
        icon: Zap,
        count: Math.round(metrics.active.totalCustomers * rangeMultiplier),
        percentage: ((metrics.active.totalCustomers / metrics.all.totalCustomers) * 100).toFixed(1),
        ltv: `₹${(metrics.active.avgLifetimeValue / 100000).toFixed(1)}L`,
        satisfaction: `${metrics.active.avgSatisfaction}/10`,
      },
      {
        key: 'atrisk',
        label: 'At-Risk',
        color: '#ef4444',
        icon: AlertCircle,
        count: Math.round(metrics.atrisk.totalCustomers * rangeMultiplier),
        percentage: ((metrics.atrisk.totalCustomers / metrics.all.totalCustomers) * 100).toFixed(1),
        ltv: `₹${(metrics.atrisk.avgLifetimeValue / 100000).toFixed(1)}L`,
        satisfaction: `${metrics.atrisk.avgSatisfaction}/10`,
      },
      {
        key: 'dormant',
        label: 'Dormant',
        color: '#f59e0b',
        icon: AlertCircle,
        count: Math.round(metrics.dormant.totalCustomers * rangeMultiplier),
        percentage: ((metrics.dormant.totalCustomers / metrics.all.totalCustomers) * 100).toFixed(1),
        ltv: `₹${(metrics.dormant.avgLifetimeValue / 100000).toFixed(1)}L`,
        satisfaction: `${metrics.dormant.avgSatisfaction}/10`,
      },
    ];
  };

  const currentMetrics = getSegmentMetrics(selectedSegment);
  const segments = getDetailedSegments();

  return (
    <div className="space-y-6">
      {/* Pie Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={segmentData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {segmentData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => value.toLocaleString()} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Segment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {segments.map((segment) => {
          const Icon = segment.icon;
          return (
            <div
              key={segment.key}
              onClick={() => onSegmentChange(segment.key)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedSegment === segment.key
                  ? `border-[${segment.color}] bg-blue-50`
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
              style={selectedSegment === segment.key ? { borderColor: segment.color } : {}}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: segment.color + '20' }}
                  >
                    <Icon size={20} style={{ color: segment.color }} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{segment.label}</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {(segment.count / 1000).toFixed(1)}K
                    </p>
                  </div>
                </div>
                <span
                  className="text-xs font-semibold px-2 py-1 rounded-full"
                  style={{ backgroundColor: segment.color + '20', color: segment.color }}
                >
                  {segment.percentage}%
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-200">
                <div>
                  <p className="text-xs text-gray-500">Avg LTV</p>
                  <p className="text-sm font-semibold text-gray-900">{segment.ltv}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Satisfaction</p>
                  <p className="text-sm font-semibold text-gray-900">{segment.satisfaction}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Metrics */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h4 className="text-sm font-semibold text-gray-900 mb-4">
          {segments.find((s) => s.key === selectedSegment)?.label} - Key Metrics
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {currentMetrics.map((metric, idx) => (
            <div key={idx} className="p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600 mb-2">{metric.label}</p>
              <p className="text-xl font-bold text-gray-900">{metric.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
