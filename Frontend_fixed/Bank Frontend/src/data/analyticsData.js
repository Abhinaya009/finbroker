/**
 * Mock analytics data for FinBroker
 * Structured like real backend API responses
 */

// Extended data for different time periods
const extendedLeadsAndConversions = {
  '7d': [
    { month: 'Mon', leads: 120, conversions: 22 },
    { month: 'Tue', leads: 145, conversions: 26 },
    { month: 'Wed', leads: 132, conversions: 24 },
    { month: 'Thu', leads: 156, conversions: 28 },
    { month: 'Fri', leads: 168, conversions: 31 },
    { month: 'Sat', leads: 89, conversions: 15 },
    { month: 'Sun', leads: 76, conversions: 13 },
  ],
  '30d': [
    { month: 'Week 1', leads: 520, conversions: 96 },
    { month: 'Week 2', leads: 580, conversions: 107 },
    { month: 'Week 3', leads: 650, conversions: 120 },
    { month: 'Week 4', leads: 610, conversions: 112 },
  ],
  '90d': [
    { month: 'Jan', leads: 850, conversions: 142 },
    { month: 'Feb', leads: 920, conversions: 168 },
    { month: 'Mar', leads: 1050, conversions: 189 },
  ],
  '6m': [
    { month: 'Sep', leads: 950, conversions: 171 },
    { month: 'Oct', leads: 1050, conversions: 189 },
    { month: 'Nov', leads: 1400, conversions: 267 },
    { month: 'Dec', leads: 890, conversions: 156 },
    { month: 'Jan', leads: 1100, conversions: 198 },
    { month: 'Feb', leads: 890, conversions: 156 },
  ],
  '12m': [
    { month: 'Jan', leads: 850, conversions: 142 },
    { month: 'Feb', leads: 920, conversions: 168 },
    { month: 'Mar', leads: 1050, conversions: 189 },
    { month: 'Apr', leads: 890, conversions: 156 },
    { month: 'May', leads: 1200, conversions: 234 },
    { month: 'Jun', leads: 1100, conversions: 198 },
    { month: 'Jul', leads: 950, conversions: 171 },
    { month: 'Aug', leads: 1300, conversions: 251 },
    { month: 'Sep', leads: 1150, conversions: 212 },
    { month: 'Oct', leads: 1050, conversions: 189 },
    { month: 'Nov', leads: 1400, conversions: 267 },
    { month: 'Dec', leads: 890, conversions: 156 },
  ],
  'ytd': [
    { month: 'Jan', leads: 850, conversions: 142 },
    { month: 'Feb', leads: 920, conversions: 168 },
  ],
};

export const getAnalyticsDataByRange = (timeRange) => {
  const kpisByRange = {
    '7d': {
      totalLeads: 986,
      totalCustomers: 45230,
      conversionRate: 16.2,
      totalRevenue: 425000,
      leadsThisMonth: 986,
      conversionTrend: 1.5,
      revenueTrend: 3.2,
    },
    '30d': {
      totalLeads: 2360,
      totalCustomers: 45450,
      conversionRate: 17.8,
      totalRevenue: 980000,
      leadsThisMonth: 2360,
      conversionTrend: 2.1,
      revenueTrend: 5.8,
    },
    '90d': {
      totalLeads: 2820,
      totalCustomers: 45890,
      conversionRate: 18.1,
      totalRevenue: 1250000,
      leadsThisMonth: 2820,
      conversionTrend: 1.8,
      revenueTrend: 4.5,
    },
    '6m': {
      totalLeads: 6380,
      totalCustomers: 46120,
      conversionRate: 18.3,
      totalRevenue: 1890000,
      leadsThisMonth: 6380,
      conversionTrend: 2.2,
      revenueTrend: 7.2,
    },
    '12m': {
      totalLeads: 12450,
      totalCustomers: 46800,
      conversionRate: 18.5,
      totalRevenue: 2850000,
      leadsThisMonth: 12450,
      conversionTrend: 2.3,
      revenueTrend: 12.5,
    },
    'ytd': {
      totalLeads: 1770,
      totalCustomers: 47100,
      conversionRate: 16.8,
      totalRevenue: 620000,
      leadsThisMonth: 1770,
      conversionTrend: 1.2,
      revenueTrend: 2.1,
    },
  };

  const revenueDataByRange = {
    '7d': [
      { product: 'Personal Loan', revenue: 85000 },
      { product: 'Home Loan', revenue: 120000 },
      { product: 'Credit Card', revenue: 45000 },
      { product: 'Savings Account', revenue: 85000 },
      { product: 'Vehicle Loan', revenue: 90000 },
    ],
    '30d': [
      { product: 'Personal Loan', revenue: 210000 },
      { product: 'Home Loan', revenue: 280000 },
      { product: 'Credit Card', revenue: 105000 },
      { product: 'Savings Account', revenue: 190000 },
      { product: 'Vehicle Loan', revenue: 195000 },
    ],
    '90d': [
      { product: 'Personal Loan', revenue: 280000 },
      { product: 'Home Loan', revenue: 380000 },
      { product: 'Credit Card', revenue: 135000 },
      { product: 'Savings Account', revenue: 235000 },
      { product: 'Vehicle Loan', revenue: 285000 },
    ],
    '6m': [
      { product: 'Personal Loan', revenue: 350000 },
      { product: 'Home Loan', revenue: 520000 },
      { product: 'Credit Card', revenue: 165000 },
      { product: 'Savings Account', revenue: 380000 },
      { product: 'Vehicle Loan', revenue: 485000 },
    ],
    '12m': [
      { product: 'Personal Loan', revenue: 425000 },
      { product: 'Home Loan', revenue: 650000 },
      { product: 'Credit Card', revenue: 180000 },
      { product: 'Savings Account', revenue: 220000 },
      { product: 'Vehicle Loan', revenue: 375000 },
    ],
    'ytd': [
      { product: 'Personal Loan', revenue: 85000 },
      { product: 'Home Loan', revenue: 120000 },
      { product: 'Credit Card', revenue: 45000 },
      { product: 'Savings Account', revenue: 85000 },
      { product: 'Vehicle Loan', revenue: 285000 },
    ],
  };

  const topProductsByRange = {
    '7d': [
      { name: 'Personal Loan - Instant', value: 30, color: '#3b82f6' },
      { name: 'Home Loan - Premium', value: 35, color: '#10b981' },
      { name: 'Vehicle Loan', value: 20, color: '#f59e0b' },
      { name: 'Credit Card', value: 10, color: '#8b5cf6' },
      { name: 'Savings Account', value: 5, color: '#06b6d4' },
    ],
    '30d': [
      { name: 'Personal Loan - Instant', value: 32, color: '#3b82f6' },
      { name: 'Home Loan - Premium', value: 33, color: '#10b981' },
      { name: 'Vehicle Loan', value: 19, color: '#f59e0b' },
      { name: 'Credit Card', value: 11, color: '#8b5cf6' },
      { name: 'Savings Account', value: 5, color: '#06b6d4' },
    ],
    '90d': [
      { name: 'Personal Loan - Instant', value: 34, color: '#3b82f6' },
      { name: 'Home Loan - Premium', value: 31, color: '#10b981' },
      { name: 'Vehicle Loan', value: 18, color: '#f59e0b' },
      { name: 'Credit Card', value: 12, color: '#8b5cf6' },
      { name: 'Savings Account', value: 5, color: '#06b6d4' },
    ],
    '6m': [
      { name: 'Personal Loan - Instant', value: 33, color: '#3b82f6' },
      { name: 'Home Loan - Premium', value: 32, color: '#10b981' },
      { name: 'Vehicle Loan', value: 19, color: '#f59e0b' },
      { name: 'Credit Card', value: 11, color: '#8b5cf6' },
      { name: 'Savings Account', value: 5, color: '#06b6d4' },
    ],
    '12m': [
      { name: 'Personal Loan - Instant', value: 35, color: '#3b82f6' },
      { name: 'Home Loan - Premium', value: 28, color: '#10b981' },
      { name: 'Vehicle Loan', value: 18, color: '#f59e0b' },
      { name: 'Credit Card', value: 12, color: '#8b5cf6' },
      { name: 'Savings Account', value: 7, color: '#06b6d4' },
    ],
    'ytd': [
      { name: 'Personal Loan - Instant', value: 28, color: '#3b82f6' },
      { name: 'Home Loan - Premium', value: 35, color: '#10b981' },
      { name: 'Vehicle Loan', value: 22, color: '#f59e0b' },
      { name: 'Credit Card', value: 10, color: '#8b5cf6' },
      { name: 'Savings Account', value: 5, color: '#06b6d4' },
    ],
  };

  const dateRangeData = {
    '7d': { startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), endDate: new Date(), period: 'Last 7 Days' },
    '30d': { startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), endDate: new Date(), period: 'Last 30 Days' },
    '90d': { startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), endDate: new Date(), period: 'Last 90 Days' },
    '6m': { startDate: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000), endDate: new Date(), period: 'Last 6 Months' },
    '12m': { startDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000), endDate: new Date(), period: 'Last 12 Months' },
    'ytd': { startDate: new Date(new Date().getFullYear(), 0, 1), endDate: new Date(), period: 'Year to Date' },
  };

  return {
    kpis: kpisByRange[timeRange] || kpisByRange['12m'],
    leadsAndConversions: extendedLeadsAndConversions[timeRange] || extendedLeadsAndConversions['12m'],
    revenuePerProduct: revenueDataByRange[timeRange] || revenueDataByRange['12m'],
    topPerformingProducts: topProductsByRange[timeRange] || topProductsByRange['12m'],
    dateRange: dateRangeData[timeRange] || dateRangeData['12m'],
  };
};

// Default export for backward compatibility
export const mockAnalyticsData = getAnalyticsDataByRange('12m');

// Helper function to calculate percentage change
export const calculatePercentageChange = (current, previous) => {
  if (previous === 0) return 0;
  return (((current - previous) / previous) * 100).toFixed(1);
};

// Helper function to format currency
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

// Helper function to format numbers with commas
export const formatNumber = (value) => {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
