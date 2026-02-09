/**
 * Analytics Page - Main analytics dashboard for FinBroker
 * Displays KPIs, charts, and insights with time period selection
 */

import { useState, useEffect } from 'react';
import { TrendingUp, Users, BarChart3, Target, DollarSign, Eye } from 'lucide-react';
import BankAppShell from '../../components/layout/BankAppShell';
import KPICard from '../../components/analytics/KPICard';
import AnalyticsCharts from '../../components/analytics/AnalyticsCharts';
import DateRangeSelector from '../../components/analytics/DateRangeSelector';
import { getAnalyticsDataByRange, formatCurrency } from '../../data/analyticsData';

const AnalyticsGrowth = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRange, setSelectedRange] = useState('12m');

  // Simulate API call with dummy data based on selected range
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      const data = getAnalyticsDataByRange(selectedRange);
      setAnalyticsData(data);
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [selectedRange]);

  const handleRangeChange = (newRange) => {
    setSelectedRange(newRange);
  };

  if (isLoading) {
    return (
      <BankAppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 mb-4">
              <div className="h-8 w-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
            </div>
            <p className="text-slate-600 font-medium">Loading analytics...</p>
          </div>
        </div>
      </BankAppShell>
    );
  }

  return (
    <BankAppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Analytics & Insights
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              {analyticsData?.dateRange?.period} performance metrics and trends
            </p>
          </div>
          <DateRangeSelector selectedRange={selectedRange} onRangeChange={handleRangeChange} />
        </div>

        {/* Date Range Info */}
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-indigo-900">Analysis Period</p>
              <p className="text-xs text-indigo-700 mt-1">
                {analyticsData?.dateRange?.startDate?.toLocaleDateString()} to{' '}
                {analyticsData?.dateRange?.endDate?.toLocaleDateString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-indigo-600 font-medium">Period: {analyticsData?.dateRange?.period}</p>
            </div>
          </div>
        </div>

        {/* KPI Cards Section */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
            Key Performance Indicators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {/* Total Customers (Moved from Customer Insights) */}
             <KPICard
              title="Total Customers"
              value={analyticsData?.kpis?.totalCustomers}
              format="number"
              trend={1.6} 
              trendLabel="vs last period"
              icon={Users}
              iconBgColor="bg-purple-100"
              iconColor="text-purple-600"
              description="Active customer base"
            />

            {/* Total Leads Generated */}
            <KPICard
              title="Total Leads Generated"
              value={analyticsData?.kpis?.totalLeads}
              format="number"
              trend={analyticsData?.kpis?.leadsThisMonth > 800 ? 3.2 : -1.5}
              trendLabel="vs last period"
              icon={Users}
              iconBgColor="bg-blue-100"
              iconColor="text-blue-600"
              description="All leads in period"
            />

            {/* Conversion Rate */}
            <KPICard
              title="Conversion Rate"
              value={analyticsData?.kpis?.conversionRate}
              format="percentage"
              trend={analyticsData?.kpis?.conversionTrend}
              trendLabel="vs last period"
              icon={Target}
              iconBgColor="bg-green-100"
              iconColor="text-green-600"
              description="Lead to customer"
            />

            {/* Total Revenue / Commission */}
            <KPICard
              title="Total Revenue"
              value={analyticsData?.kpis?.totalRevenue}
              format="currency"
              trend={analyticsData?.kpis?.revenueTrend}
              trendLabel="vs last period"
              icon={DollarSign}
              iconBgColor="bg-purple-100"
              iconColor="text-purple-600"
              description="Commission earned"
            />
          </div>
        </div>

        {/* Additional Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Leads in Period */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Leads in Period
              </p>
              <Eye size={16} className="text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-900">
              {analyticsData?.kpis?.leadsThisMonth.toLocaleString()}
            </p>
            <p className="text-xs text-blue-700 mt-2">
              {analyticsData?.kpis?.conversionTrend > 0 ? '↑' : '↓'} Trend:{' '}
              {analyticsData?.kpis?.conversionTrend}%
            </p>
          </div>

          {/* Top Product */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-green-700 uppercase tracking-wider">
                Top Product
              </p>
              <BarChart3 size={16} className="text-green-600" />
            </div>
            <p className="text-lg font-bold text-green-900">
              {analyticsData?.topPerformingProducts?.[0]?.name || 'Personal Loan'}
            </p>
            <p className="text-xs text-green-700 mt-2">
              {analyticsData?.topPerformingProducts?.[0]?.value}% of revenue
            </p>
          </div>

          {/* Conversion Rate Trend */}
          <div className="bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-purple-700 uppercase tracking-wider">
                Conversion Rate
              </p>
              <TrendingUp size={16} className="text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-purple-900">
              {analyticsData?.kpis?.conversionRate.toFixed(1)}%
            </p>
            <p className="text-xs text-purple-700 mt-2">
              {analyticsData?.kpis?.conversionTrend > 0 ? 'Steady growth ↑' : 'Slight decline ↓'}
            </p>
          </div>
        </div>

        {/* Charts Section */}
        <div>
          <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
            Detailed Analytics
          </h2>
          <AnalyticsCharts
            leadsConversionData={analyticsData?.leadsAndConversions}
            revenueData={analyticsData?.revenuePerProduct}
            topProducts={analyticsData?.topPerformingProducts}
            timeRange={selectedRange}
          />
        </div>

        {/* Footer Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-sm text-blue-800">
          <p className="font-medium">📊 Data Note:</p>
          <p className="text-xs mt-1">
            This dashboard displays mock data for demonstration purposes. Data is automatically updated based on the
            selected time period. In production, this will connect to your real API endpoints for live analytics.
          </p>
        </div>
      </div>
    </BankAppShell>
  );
};

export default AnalyticsGrowth;
