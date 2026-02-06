import React, { useState } from 'react';
import BankAppShell from '../../components/layout/BankAppShell';
import CustomerSegmentation from '../../components/customerInsights/CustomerSegmentation';
import EngagementMetrics from '../../components/customerInsights/EngagementMetrics';
import SpendingSavingAnalysis from '../../components/customerInsights/SpendingSavingAnalysis';
import RetentionAnalysis from '../../components/customerInsights/RetentionAnalysis';
import SatisfactionTrends from '../../components/customerInsights/SatisfactionTrends';
import { Users, TrendingUp, AlertCircle, Zap } from 'lucide-react';
import { customerMetrics } from '../../data/customerInsightsData';

export default function CustomerInsights() {
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [activeTab, setActiveTab] = useState('segmentation');
  const [timeRange, setTimeRange] = useState('30d');

  const metrics = customerMetrics[selectedSegment];
  const rangeMultiplier = {
    '7d': 0.72,
    '30d': 1,
    '90d': 1.08,
    '12m': 1.2,
  }[timeRange];

  const adjustedTotalCustomers = Math.max(0, Math.round(metrics.totalCustomers * rangeMultiplier));
  const activeCustomersCount = Math.max(0, Math.round(metrics.activeCustomers * rangeMultiplier));
  const activeCustomersRate = (activeCustomersCount / Math.max(1, adjustedTotalCustomers)) * 100;
  const activityScore = Math.min(10, Math.max(0, metrics.avgEngagementScore + (timeRange === '12m' ? 0.4 : timeRange === '7d' ? -0.2 : 0)));
  const churnRate = Math.max(0, metrics.churnRate + (timeRange === '12m' ? 0.6 : timeRange === '7d' ? -0.3 : 0));
  const churnRiskCount = Math.round(adjustedTotalCustomers * (churnRate / 100));

  const statCards = [
    {
      label: 'Total Customers',
      value: adjustedTotalCustomers.toLocaleString(),
      subtext: `vs ${metrics.totalCustomers.toLocaleString()} baseline`,
      change: timeRange === '7d' ? -1.2 : timeRange === '12m' ? 3.4 : 1.6,
      icon: Users,
      color: 'blue',
    },
    {
      label: 'Active Customers',
      value: activeCustomersCount.toLocaleString(),
      subtext: `${activeCustomersRate.toFixed(1)}% active`,
      change: timeRange === '7d' ? -0.6 : timeRange === '12m' ? 2.1 : 1.1,
      icon: Zap,
      color: 'green',
    },
    {
      label: 'Customer Activity Score',
      value: `${activityScore.toFixed(1)}/10`,
      subtext: 'Engagement intensity',
      change: timeRange === '7d' ? -0.3 : timeRange === '12m' ? 0.6 : 0.2,
      icon: TrendingUp,
      color: 'purple',
    },
    {
      label: 'Churn Risk',
      value: `${churnRate.toFixed(1)}%`,
      subtext: `${churnRiskCount.toLocaleString()} customers`,
      change: timeRange === '7d' ? -0.4 : timeRange === '12m' ? 0.7 : 0.3,
      icon: AlertCircle,
      color: 'red',
    },
  ];

  const tabs = [
    { id: 'segmentation', label: 'Segmentation', icon: 'Users' },
    { id: 'engagement', label: 'Engagement', icon: 'Activity' },
    { id: 'spending', label: 'Spending & Savings', icon: 'TrendingUp' },
    { id: 'retention', label: 'Retention & Churn', icon: 'Heart' },
    { id: 'satisfaction', label: 'Satisfaction', icon: 'Star' },
  ];

  const colorMap = {
    blue: {
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      border: 'border-blue-200',
      light: 'bg-blue-500',
    },
    green: {
      bg: 'bg-green-50',
      text: 'text-green-600',
      border: 'border-green-200',
      light: 'bg-green-500',
    },
    purple: {
      bg: 'bg-purple-50',
      text: 'text-purple-600',
      border: 'border-purple-200',
      light: 'bg-purple-500',
    },
    red: {
      bg: 'bg-red-50',
      text: 'text-red-600',
      border: 'border-red-200',
      light: 'bg-red-500',
    },
  };

  return (
    <BankAppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Customer Insights</h1>
            <p className="text-gray-600 mt-1">Deep dive into customer segmentation, engagement, and retention analytics</p>
          </div>
        </div>

        {/* Unified Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-2">Time Period</p>
            <div className="flex flex-wrap gap-2">
              {['7d', '30d', '90d', '12m'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    timeRange === range
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <div className="min-w-[220px]">
            <p className="text-xs font-semibold text-gray-500 mb-2">Customer Segment</p>
            <select
              value={selectedSegment}
              onChange={(e) => setSelectedSegment(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="highValue">High-Value</option>
              <option value="atrisk">At-Risk</option>
              <option value="dormant">Dormant</option>
            </select>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card, idx) => {
            const Icon = card.icon;
            const color = colorMap[card.color];
            return (
              <div key={idx} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 rounded-xl ${color.light} bg-opacity-15`}>
                    <Icon size={18} className={color.text} />
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${card.change >= 0 ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                    {card.change > 0 ? '+' : ''}{card.change}%
                  </span>
                </div>
                <p className="text-sm font-semibold text-gray-500 mb-1">{card.label}</p>
                <p className="text-2xl font-bold text-gray-900 mb-1">{card.value}</p>
                <p className="text-xs text-gray-500">{card.subtext}</p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="flex overflow-x-auto border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'segmentation' && (
              <CustomerSegmentation
                selectedSegment={selectedSegment}
                onSegmentChange={setSelectedSegment}
                timeRange={timeRange}
              />
            )}

            {activeTab === 'engagement' && (
              <EngagementMetrics selectedSegment={selectedSegment} timeRange={timeRange} />
            )}

            {activeTab === 'spending' && (
              <SpendingSavingAnalysis selectedSegment={selectedSegment} timeRange={timeRange} />
            )}

            {activeTab === 'retention' && (
              <RetentionAnalysis selectedSegment={selectedSegment} timeRange={timeRange} />
            )}

            {activeTab === 'satisfaction' && (
              <SatisfactionTrends selectedSegment={selectedSegment} timeRange={timeRange} />
            )}
          </div>
        </div>

        {/* Export & Actions */}
        <div className="flex justify-end gap-3">
          <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition">
            Export Report
          </button>
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
            Create Campaign
          </button>
        </div>
      </div>
    </BankAppShell>
  );
}
