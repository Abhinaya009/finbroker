/**
 * Customer Insights Mock Data
 * Realistic customer segmentation, engagement, and retention metrics
 */

export const customerSegments = {
  all: { label: 'All Customers', color: '#6366f1', icon: 'Users' },
  highValue: { label: 'High-Value Customers', color: '#3b82f6', icon: 'Crown' },
  active: { label: 'Active Users', color: '#10b981', icon: 'Zap' },
  dormant: { label: 'Dormant Users', color: '#f59e0b', icon: 'AlertCircle' },
  atrisk: { label: 'At-Risk Customers', color: '#ef4444', icon: 'TrendingDown' },
};

export const customerMetrics = {
  all: {
    totalCustomers: 45230,
    activeCustomers: 38450,
    newCustomers: 2340,
    churnRate: 2.3,
    avgLifetimeValue: 125000,
    avgEngagementScore: 7.2,
    avgSatisfaction: 8.1,
  },
  highValue: {
    totalCustomers: 5230,
    activeCustomers: 4890,
    newCustomers: 145,
    churnRate: 0.8,
    avgLifetimeValue: 850000,
    avgEngagementScore: 8.9,
    avgSatisfaction: 9.2,
  },
  active: {
    totalCustomers: 28450,
    activeCustomers: 27890,
    newCustomers: 1456,
    churnRate: 1.2,
    avgLifetimeValue: 185000,
    avgEngagementScore: 8.4,
    avgSatisfaction: 8.5,
  },
  dormant: {
    totalCustomers: 8900,
    activeCustomers: 450,
    newCustomers: 234,
    churnRate: 15.8,
    avgLifetimeValue: 35000,
    avgEngagementScore: 2.1,
    avgSatisfaction: 5.2,
  },
  atrisk: {
    totalCustomers: 2650,
    activeCustomers: 1220,
    newCustomers: 505,
    churnRate: 18.5,
    avgLifetimeValue: 65000,
    avgEngagementScore: 3.8,
    avgSatisfaction: 5.8,
  },
};

export const engagementPatterns = {
  all: [
    { category: 'Digital Banking', usage: 92, trend: 5 },
    { category: 'Mobile App', usage: 78, trend: 12 },
    { category: 'Investment Products', usage: 54, trend: 8 },
    { category: 'Loan Products', usage: 48, trend: -2 },
    { category: 'Insurance Products', usage: 32, trend: 3 },
  ],
  highValue: [
    { category: 'Digital Banking', usage: 98, trend: 2 },
    { category: 'Mobile App', usage: 95, trend: 8 },
    { category: 'Investment Products', usage: 87, trend: 12 },
    { category: 'Loan Products', usage: 76, trend: 5 },
    { category: 'Insurance Products', usage: 72, trend: 8 },
  ],
  active: [
    { category: 'Digital Banking', usage: 94, trend: 6 },
    { category: 'Mobile App', usage: 82, trend: 14 },
    { category: 'Investment Products', usage: 58, trend: 9 },
    { category: 'Loan Products', usage: 52, trend: 0 },
    { category: 'Insurance Products', usage: 38, trend: 4 },
  ],
  dormant: [
    { category: 'Digital Banking', usage: 12, trend: -8 },
    { category: 'Mobile App', usage: 8, trend: -12 },
    { category: 'Investment Products', usage: 2, trend: -5 },
    { category: 'Loan Products', usage: 1, trend: -3 },
    { category: 'Insurance Products', usage: 0, trend: 0 },
  ],
  atrisk: [
    { category: 'Digital Banking', usage: 28, trend: -15 },
    { category: 'Mobile App', usage: 18, trend: -20 },
    { category: 'Investment Products', usage: 8, trend: -12 },
    { category: 'Loan Products', usage: 5, trend: -8 },
    { category: 'Insurance Products', usage: 3, trend: -5 },
  ],
};

export const spendingBehavior = {
  all: {
    categories: [
      { name: 'Salary/Income', amount: 2850000, percentage: 35, trend: 2 },
      { name: 'Utilities & Bills', amount: 580000, percentage: 7, trend: -1 },
      { name: 'Groceries & Food', amount: 920000, percentage: 11, trend: 3 },
      { name: 'Shopping & Retail', amount: 740000, percentage: 9, trend: 5 },
      { name: 'Entertainment', amount: 420000, percentage: 5, trend: 2 },
      { name: 'Subscriptions', amount: 185000, percentage: 2, trend: 8 },
      { name: 'Transportation', amount: 310000, percentage: 4, trend: -2 },
      { name: 'Healthcare', amount: 280000, percentage: 3, trend: 1 },
      { name: 'Education', amount: 215000, percentage: 3, trend: 4 },
      { name: 'Savings & Investments', amount: 1325000, percentage: 16, trend: 6 },
    ],
    avgMonthlySpend: 8175000,
    avgMonthlySavings: 1325000,
    savingsRate: 16.2,
  },
  highValue: {
    categories: [
      { name: 'Salary/Income', amount: 5200000, percentage: 32, trend: 3 },
      { name: 'Utilities & Bills', amount: 920000, percentage: 6, trend: 0 },
      { name: 'Groceries & Food', amount: 1480000, percentage: 9, trend: 2 },
      { name: 'Shopping & Retail', amount: 1850000, percentage: 11, trend: 7 },
      { name: 'Entertainment', amount: 980000, percentage: 6, trend: 4 },
      { name: 'Subscriptions', amount: 425000, percentage: 3, trend: 10 },
      { name: 'Transportation', amount: 680000, percentage: 4, trend: -1 },
      { name: 'Healthcare', amount: 520000, percentage: 3, trend: 2 },
      { name: 'Education', amount: 620000, percentage: 4, trend: 5 },
      { name: 'Savings & Investments', amount: 3950000, percentage: 24, trend: 8 },
    ],
    avgMonthlySpend: 16605000,
    avgMonthlySavings: 3950000,
    savingsRate: 23.8,
  },
  active: {
    categories: [
      { name: 'Salary/Income', amount: 2450000, percentage: 36, trend: 2 },
      { name: 'Utilities & Bills', amount: 480000, percentage: 7, trend: -1 },
      { name: 'Groceries & Food', amount: 720000, percentage: 11, trend: 3 },
      { name: 'Shopping & Retail', amount: 580000, percentage: 9, trend: 4 },
      { name: 'Entertainment', amount: 320000, percentage: 5, trend: 2 },
      { name: 'Subscriptions', amount: 145000, percentage: 2, trend: 7 },
      { name: 'Transportation', amount: 250000, percentage: 4, trend: -2 },
      { name: 'Healthcare', amount: 210000, percentage: 3, trend: 1 },
      { name: 'Education', amount: 165000, percentage: 2, trend: 3 },
      { name: 'Savings & Investments', amount: 1065000, percentage: 15, trend: 5 },
    ],
    avgMonthlySpend: 6975000,
    avgMonthlySavings: 1065000,
    savingsRate: 15.3,
  },
  dormant: {
    categories: [
      { name: 'Salary/Income', amount: 380000, percentage: 42, trend: -8 },
      { name: 'Utilities & Bills', amount: 65000, percentage: 7, trend: -3 },
      { name: 'Groceries & Food', amount: 95000, percentage: 11, trend: -2 },
      { name: 'Shopping & Retail', amount: 60000, percentage: 7, trend: -5 },
      { name: 'Entertainment', amount: 35000, percentage: 4, trend: -3 },
      { name: 'Subscriptions', amount: 18000, percentage: 2, trend: -2 },
      { name: 'Transportation', amount: 30000, percentage: 3, trend: -4 },
      { name: 'Healthcare', amount: 25000, percentage: 3, trend: -1 },
      { name: 'Education', amount: 20000, percentage: 2, trend: -2 },
      { name: 'Savings & Investments', amount: 52000, percentage: 6, trend: -8 },
    ],
    avgMonthlySpend: 875000,
    avgMonthlySavings: 52000,
    savingsRate: 5.9,
  },
  atrisk: {
    categories: [
      { name: 'Salary/Income', amount: 650000, percentage: 38, trend: -12 },
      { name: 'Utilities & Bills', amount: 95000, percentage: 6, trend: -4 },
      { name: 'Groceries & Food', amount: 180000, percentage: 11, trend: -3 },
      { name: 'Shopping & Retail', amount: 130000, percentage: 8, trend: -8 },
      { name: 'Entertainment', amount: 65000, percentage: 4, trend: -5 },
      { name: 'Subscriptions', amount: 32000, percentage: 2, trend: -4 },
      { name: 'Transportation', amount: 60000, percentage: 4, trend: -6 },
      { name: 'Healthcare', amount: 45000, percentage: 3, trend: -2 },
      { name: 'Education', amount: 35000, percentage: 2, trend: -3 },
      { name: 'Savings & Investments', amount: 65000, percentage: 4, trend: -12 },
    ],
    avgMonthlySpend: 1720000,
    avgMonthlySavings: 65000,
    savingsRate: 3.8,
  },
};

export const retentionMetrics = {
  all: {
    churnRate: 2.3,
    retentionRate: 97.7,
    avgCustomerLifespan: 6.2,
    avgChurnTime: 4.8,
    onboardingSuccess: 94.5,
    reactivationRate: 18.3,
  },
  highValue: {
    churnRate: 0.8,
    retentionRate: 99.2,
    avgCustomerLifespan: 8.5,
    avgChurnTime: 7.2,
    onboardingSuccess: 98.7,
    reactivationRate: 42.5,
  },
  active: {
    churnRate: 1.2,
    retentionRate: 98.8,
    avgCustomerLifespan: 7.1,
    avgChurnTime: 5.9,
    onboardingSuccess: 96.2,
    reactivationRate: 35.8,
  },
  dormant: {
    churnRate: 15.8,
    retentionRate: 84.2,
    avgCustomerLifespan: 3.2,
    avgChurnTime: 2.1,
    onboardingSuccess: 78.5,
    reactivationRate: 8.2,
  },
  atrisk: {
    churnRate: 18.5,
    retentionRate: 81.5,
    avgCustomerLifespan: 2.8,
    avgChurnTime: 1.5,
    onboardingSuccess: 72.3,
    reactivationRate: 12.5,
  },
};

export const satisfactionMetrics = {
  all: [
    { metric: 'Overall Satisfaction', score: 8.1, trend: 2 },
    { metric: 'Service Quality', score: 8.3, trend: 1 },
    { metric: 'User Experience', score: 7.8, trend: 3 },
    { metric: 'Product Variety', score: 7.5, trend: 2 },
    { metric: 'Customer Support', score: 8.2, trend: 0 },
    { metric: 'Fee Competitiveness', score: 7.2, trend: -1 },
  ],
  highValue: [
    { metric: 'Overall Satisfaction', score: 9.2, trend: 2 },
    { metric: 'Service Quality', score: 9.3, trend: 1 },
    { metric: 'User Experience', score: 9.1, trend: 3 },
    { metric: 'Product Variety', score: 8.9, trend: 2 },
    { metric: 'Customer Support', score: 9.4, trend: 1 },
    { metric: 'Fee Competitiveness', score: 8.5, trend: 0 },
  ],
  active: [
    { metric: 'Overall Satisfaction', score: 8.5, trend: 2 },
    { metric: 'Service Quality', score: 8.6, trend: 1 },
    { metric: 'User Experience', score: 8.2, trend: 3 },
    { metric: 'Product Variety', score: 8.0, trend: 2 },
    { metric: 'Customer Support', score: 8.4, trend: 0 },
    { metric: 'Fee Competitiveness', score: 7.6, trend: -1 },
  ],
  dormant: [
    { metric: 'Overall Satisfaction', score: 5.2, trend: -2 },
    { metric: 'Service Quality', score: 5.8, trend: -1 },
    { metric: 'User Experience', score: 4.9, trend: -3 },
    { metric: 'Product Variety', score: 5.1, trend: -2 },
    { metric: 'Customer Support', score: 5.5, trend: -1 },
    { metric: 'Fee Competitiveness', score: 4.8, trend: 1 },
  ],
  atrisk: [
    { metric: 'Overall Satisfaction', score: 5.8, trend: -3 },
    { metric: 'Service Quality', score: 6.2, trend: -2 },
    { metric: 'User Experience', score: 5.5, trend: -4 },
    { metric: 'Product Variety', score: 5.3, trend: -3 },
    { metric: 'Customer Support', score: 5.9, trend: -2 },
    { metric: 'Fee Competitiveness', score: 5.1, trend: -1 },
  ],
};

export const topFeedback = {
  all: [
    { category: 'App Performance', mentions: 1240, sentiment: 'positive', trend: 8 },
    { category: 'Mobile Features', mentions: 980, sentiment: 'positive', trend: 12 },
    { category: 'Customer Service', mentions: 850, sentiment: 'positive', trend: 5 },
    { category: 'Fee Structure', mentions: 620, sentiment: 'negative', trend: -3 },
    { category: 'Onboarding Process', mentions: 450, sentiment: 'positive', trend: 10 },
  ],
  highValue: [
    { category: 'Investment Tools', mentions: 380, sentiment: 'positive', trend: 15 },
    { category: 'Personalization', mentions: 290, sentiment: 'positive', trend: 10 },
    { category: 'Premium Features', mentions: 210, sentiment: 'positive', trend: 12 },
    { category: 'Wealth Management', mentions: 185, sentiment: 'positive', trend: 8 },
    { category: 'Priority Support', mentions: 145, sentiment: 'positive', trend: 6 },
  ],
};

export const churnReasons = [
  { reason: 'Better rates at competitors', percentage: 28, count: 742 },
  { reason: 'Unsatisfactory customer service', percentage: 22, count: 583 },
  { reason: 'Limited product offerings', percentage: 18, count: 477 },
  { reason: 'High fees', percentage: 16, count: 424 },
  { reason: 'App usability issues', percentage: 10, count: 265 },
  { reason: 'Account inactivity (moved abroad)', percentage: 6, count: 159 },
];

export const reactivationOpportunities = [
  { segment: 'High-Value Dormant', count: 745, potentialValue: '₹8.9 Cr', strategy: 'Premium reactivation offer' },
  { segment: 'Active But Low-Engagement', count: 3420, potentialValue: '₹12.5 Cr', strategy: 'Product education' },
  { segment: 'At-Risk High-Value', count: 185, potentialValue: '₹5.2 Cr', strategy: 'Personalized retention' },
  { segment: 'Recently Dormant', count: 1240, potentialValue: '₹4.8 Cr', strategy: 'Win-back campaigns' },
];
