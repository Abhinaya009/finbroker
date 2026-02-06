import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Star, TrendingUp, MessageSquare, Award } from 'lucide-react';
import { satisfactionMetrics, topFeedback } from '../../data/customerInsightsData';

export default function SatisfactionTrends({ selectedSegment, timeRange }) {
  const baseMetrics = satisfactionMetrics[selectedSegment] || satisfactionMetrics.all;
  const rangeShift = {
    '7d': -0.2,
    '30d': 0,
    '90d': 0.2,
    '12m': 0.4,
  }[timeRange] || 0;
  const metrics = baseMetrics.map((metric) => ({
    ...metric,
    score: Math.max(0, Math.min(10, metric.score + rangeShift)),
  }));
  const feedback = topFeedback.all;

  // NPS Trend Data
  const npsTrend = [
    { month: 'Jan', nps: 45, promoters: 52, passives: 28, detractors: 20 },
    { month: 'Feb', nps: 48, promoters: 55, passives: 26, detractors: 19 },
    { month: 'Mar', nps: 52, promoters: 58, passives: 24, detractors: 18 },
    { month: 'Apr', nps: 51, promoters: 57, passives: 25, detractors: 18 },
    { month: 'May', nps: 56, promoters: 61, passives: 22, detractors: 17 },
    { month: 'Jun', nps: 58, promoters: 63, passives: 20, detractors: 17 },
  ];

  const getNPSTrend = () => {
    const rangeFactor = {
      '7d': 0.95,
      '30d': 1,
      '90d': 1.03,
      '12m': 1.08,
    }[timeRange] || 1;
    if (selectedSegment === 'highValue') {
      return npsTrend.map(d => ({
        ...d,
        nps: (d.nps + 25) * rangeFactor,
        promoters: Math.min((d.promoters + 30) * rangeFactor, 98),
        detractors: Math.max((d.detractors - 20) * rangeFactor, 2)
      }));
    }
    if (selectedSegment === 'active') {
      return npsTrend.map(d => ({
        ...d,
        nps: (d.nps + 8) * rangeFactor,
        promoters: (d.promoters + 10) * rangeFactor,
        detractors: Math.max((d.detractors - 5) * rangeFactor, 0)
      }));
    }
    if (selectedSegment === 'dormant') {
      return npsTrend.map(d => ({
        ...d,
        nps: Math.max(0, (d.nps - 40) * rangeFactor),
        promoters: Math.max((d.promoters - 30) * rangeFactor, 8),
        detractors: (d.detractors + 30) * rangeFactor
      }));
    }
    if (selectedSegment === 'atrisk') {
      return npsTrend.map(d => ({
        ...d,
        nps: Math.max(0, (d.nps - 35) * rangeFactor),
        promoters: Math.max((d.promoters - 25) * rangeFactor, 12),
        detractors: (d.detractors + 25) * rangeFactor
      }));
    }
    return npsTrend.map((d) => ({
      ...d,
      nps: d.nps * rangeFactor,
      promoters: d.promoters * rangeFactor,
      detractors: d.detractors * rangeFactor,
    }));
  };

  const npsData = getNPSTrend();

  // Customer satisfaction distribution
  const satisfactionDistribution = [
    { rating: '5 stars', percentage: 45, count: 12450 },
    { rating: '4 stars', percentage: 28, count: 7740 },
    { rating: '3 stars', percentage: 16, count: 4420 },
    { rating: '2 stars', percentage: 7, count: 1934 },
    { rating: '1 star', percentage: 4, count: 1104 },
  ];

  const getRatingDistribution = () => {
    if (selectedSegment === 'highValue') {
      return [
        { rating: '5 stars', percentage: 72, count: 3528 },
        { rating: '4 stars', percentage: 20, count: 980 },
        { rating: '3 stars', percentage: 6, count: 294 },
        { rating: '2 stars', percentage: 1, count: 49 },
        { rating: '1 star', percentage: 1, count: 52 },
      ];
    }
    if (selectedSegment === 'active') {
      return [
        { rating: '5 stars', percentage: 52, count: 14792 },
        { rating: '4 stars', percentage: 32, count: 9104 },
        { rating: '3 stars', percentage: 12, count: 3414 },
        { rating: '2 stars', percentage: 3, count: 855 },
        { rating: '1 star', percentage: 1, count: 285 },
      ];
    }
    if (selectedSegment === 'dormant') {
      return [
        { rating: '5 stars', percentage: 12, count: 1068 },
        { rating: '4 stars', percentage: 18, count: 1602 },
        { rating: '3 stars', percentage: 28, count: 2492 },
        { rating: '2 stars', percentage: 22, count: 1958 },
        { rating: '1 star', percentage: 20, count: 1780 },
      ];
    }
    if (selectedSegment === 'atrisk') {
      return [
        { rating: '5 stars', percentage: 15, count: 397 },
        { rating: '4 stars', percentage: 22, count: 583 },
        { rating: '3 stars', percentage: 32, count: 848 },
        { rating: '2 stars', percentage: 20, count: 530 },
        { rating: '1 star', percentage: 11, count: 291 },
      ];
    }
    return satisfactionDistribution;
  };

  const ratingData = getRatingDistribution();

  const COLORS_RATING = ['#10b981', '#3b82f6', '#f59e0b', '#f97316', '#ef4444'];

  return (
    <div className="space-y-6">
      {/* Satisfaction Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-white rounded-lg p-3 border border-gray-200">
            <p className="text-xs text-gray-600 mb-2">{metric.metric}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900">{metric.score}</p>
                <span
                  className={`text-xs font-semibold ${
                    metric.trend > 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {metric.trend > 0 ? '+' : ''}{metric.trend}%
                </span>
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < Math.round(metric.score / 2) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* NPS Trend */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Net Promoter Score Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={npsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="nps"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 5 }}
              activeDot={{ r: 7 }}
              name="NPS Score"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Rating Distribution */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ratingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="rating" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="percentage" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* NPS Breakdown */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">NPS Breakdown</h3>
          <div className="space-y-4">
            {[
              { label: 'Promoters (9-10)', value: npsData[5].promoters, color: '#10b981' },
              { label: 'Passives (7-8)', value: npsData[5].passives, color: '#f59e0b' },
              { label: 'Detractors (0-6)', value: npsData[5].detractors, color: '#ef4444' },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-900">{item.label}</p>
                  <span className="text-lg font-bold" style={{ color: item.color }}>
                    {item.value}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{ backgroundColor: item.color, width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Feedback */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Customer Feedback</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {feedback.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg border-2 ${
                item.sentiment === 'positive'
                  ? 'border-green-200 bg-green-50'
                  : 'border-red-200 bg-red-50'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-900">{item.category}</p>
                  <p className={`text-xs font-medium ${
                    item.sentiment === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {item.sentiment === 'positive' ? '👍 Positive' : '👎 Negative'}
                  </p>
                </div>
                <span className="text-xs bg-white px-2 py-1 rounded font-semibold">
                  {item.mentions.toLocaleString()} mentions
                </span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-current border-opacity-20">
                <span className={`text-xs font-semibold ${
                  item.trend > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {item.trend > 0 ? '📈' : '📉'} {item.trend > 0 ? '+' : ''}{item.trend}% trend
                </span>
                <TrendingUp size={14} className={item.trend > 0 ? 'text-green-600' : 'text-red-600'} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Satisfaction Insights */}
      <div className={`rounded-lg p-6 border-2 ${
        selectedSegment === 'highValue' || selectedSegment === 'active'
          ? 'bg-green-50 border-green-200'
          : 'bg-red-50 border-red-200'
      }`}>
        <div className="flex items-start gap-3">
          <Award
            size={20}
            className={selectedSegment === 'highValue' || selectedSegment === 'active' ? 'text-green-600' : 'text-red-600'}
          />
          <div>
            <h4 className={`font-semibold ${
              selectedSegment === 'highValue' || selectedSegment === 'active'
                ? 'text-green-900'
                : 'text-red-900'
            } mb-2`}>
              Satisfaction Insights
            </h4>
            <p className={`text-sm ${
              selectedSegment === 'highValue' || selectedSegment === 'active'
                ? 'text-green-800'
                : 'text-red-800'
            }`}>
              {selectedSegment === 'highValue' &&
                'High-value customers show exceptional satisfaction (9.2/10) with particular strength in customer support and service quality. Focus: Maintain premium experience.'}
              {selectedSegment === 'active' &&
                'Active users demonstrate strong satisfaction (8.5/10) across all metrics. Key opportunity: Upsell premium products to increase lifetime value.'}
              {selectedSegment === 'dormant' &&
                'Dormant segment has low satisfaction (5.2/10) across all metrics. Immediate intervention: Re-engagement campaigns with service improvements needed.'}
              {selectedSegment === 'atrisk' &&
                'At-risk customers show declining satisfaction (5.8/10). Urgent action: Personalized win-back offers and service recovery programs required.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
