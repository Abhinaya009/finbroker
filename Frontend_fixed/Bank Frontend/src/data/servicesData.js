/**
 * Mock services data for FinBroker - Bank Services Module
 * Structured like real backend API responses
 */

export const mockServices = [
  {
    id: 'SRV-001',
    serviceName: 'Personal Loan - Instant',
    category: 'LOAN',
    interestRate: 10.5,
    tenure: '12-60 months',
    adoptionUsers: 12450,
    totalCapacity: 15000,
    approvalRate: 87,
    complaintsCount: 23,
    status: 'LIVE',
    createdAt: '2025-08-15T10:00:00Z',
    lastUpdated: '2026-02-01T14:30:00Z',
    performance: {
      monthlyApplications: 850,
      averageTicketSize: 350000,
      disbursementTime: '24 hours',
      defaultRate: 2.3,
      customerSatisfaction: 4.5,
    },
    features: [
      'No collateral required',
      'Instant approval in 24 hours',
      'Flexible repayment options',
      'Pre-closure allowed',
    ],
    eligibility: {
      minAge: 21,
      maxAge: 60,
      minIncome: 25000,
      minCreditScore: 650,
    },
  },
  {
    id: 'SRV-002',
    serviceName: 'Home Loan - Premium',
    category: 'LOAN',
    interestRate: 8.35,
    tenure: '5-30 years',
    adoptionUsers: 8750,
    totalCapacity: 10000,
    approvalRate: 72,
    complaintsCount: 45,
    status: 'LIVE',
    createdAt: '2025-06-20T09:00:00Z',
    lastUpdated: '2026-01-28T11:20:00Z',
    performance: {
      monthlyApplications: 320,
      averageTicketSize: 4500000,
      disbursementTime: '7-10 days',
      defaultRate: 1.8,
      customerSatisfaction: 4.7,
    },
    features: [
      'Up to ₹2 Cr loan amount',
      'Balance transfer facility',
      'Top-up loan available',
      'Tax benefits under 80C',
    ],
    eligibility: {
      minAge: 23,
      maxAge: 65,
      minIncome: 50000,
      minCreditScore: 700,
    },
  },
  {
    id: 'SRV-003',
    serviceName: 'Credit Card - Platinum Rewards',
    category: 'CREDIT_CARD',
    interestRate: 42.0,
    tenure: 'Revolving',
    adoptionUsers: 23400,
    totalCapacity: 30000,
    approvalRate: 65,
    complaintsCount: 12,
    status: 'LIVE',
    createdAt: '2025-09-10T12:00:00Z',
    lastUpdated: '2026-02-03T16:45:00Z',
    performance: {
      monthlyApplications: 1850,
      averageTicketSize: 0, // Not applicable for credit cards
      disbursementTime: '5-7 days',
      defaultRate: 4.2,
      customerSatisfaction: 4.3,
    },
    features: [
      '5% cashback on dining',
      '2X reward points on shopping',
      'Lounge access at 1000+ airports',
      'Zero annual fee first year',
    ],
    eligibility: {
      minAge: 21,
      maxAge: 70,
      minIncome: 40000,
      minCreditScore: 720,
    },
  },
  {
    id: 'SRV-004',
    serviceName: 'High Yield Savings Account',
    category: 'SAVINGS',
    interestRate: 7.25,
    tenure: 'Ongoing',
    adoptionUsers: 45600,
    totalCapacity: 50000,
    approvalRate: 95,
    complaintsCount: 8,
    status: 'LIVE',
    createdAt: '2025-05-01T08:00:00Z',
    lastUpdated: '2026-02-02T09:15:00Z',
    performance: {
      monthlyApplications: 2340,
      averageTicketSize: 0,
      disbursementTime: 'Instant',
      defaultRate: 0,
      customerSatisfaction: 4.8,
    },
    features: [
      'Zero balance account',
      'Free debit card',
      'Unlimited ATM withdrawals',
      'Mobile & net banking',
    ],
    eligibility: {
      minAge: 18,
      maxAge: 100,
      minIncome: 0,
      minCreditScore: 0,
    },
  },
  {
    id: 'SRV-005',
    serviceName: 'Business Loan - MSME',
    category: 'LOAN',
    interestRate: 12.75,
    tenure: '12-84 months',
    adoptionUsers: 3450,
    totalCapacity: 5000,
    approvalRate: 68,
    complaintsCount: 34,
    status: 'LIVE',
    createdAt: '2025-07-12T11:30:00Z',
    lastUpdated: '2026-01-25T13:40:00Z',
    performance: {
      monthlyApplications: 180,
      averageTicketSize: 1500000,
      disbursementTime: '3-5 days',
      defaultRate: 3.5,
      customerSatisfaction: 4.2,
    },
    features: [
      'Up to ₹50 Lakh loan',
      'Collateral-free up to ₹10 Lakh',
      'Government subsidy eligible',
      'Working capital support',
    ],
    eligibility: {
      minAge: 25,
      maxAge: 65,
      minIncome: 0,
      minCreditScore: 680,
    },
  },
  {
    id: 'SRV-006',
    serviceName: 'Credit Card - Travel Elite',
    category: 'CREDIT_CARD',
    interestRate: 45.0,
    tenure: 'Revolving',
    adoptionUsers: 8900,
    totalCapacity: 15000,
    approvalRate: 55,
    complaintsCount: 5,
    status: 'LIVE',
    createdAt: '2025-10-05T14:00:00Z',
    lastUpdated: '2026-02-04T10:20:00Z',
    performance: {
      monthlyApplications: 450,
      averageTicketSize: 0,
      disbursementTime: '7 days',
      defaultRate: 3.8,
      customerSatisfaction: 4.6,
    },
    features: [
      'Complimentary airport lounge access',
      '10X miles on international spends',
      'Travel insurance up to ₹1 Cr',
      'Concierge services 24/7',
    ],
    eligibility: {
      minAge: 25,
      maxAge: 65,
      minIncome: 100000,
      minCreditScore: 750,
    },
  },
  {
    id: 'SRV-007',
    serviceName: 'Fixed Deposit - Tax Saver',
    category: 'SAVINGS',
    interestRate: 7.5,
    tenure: '5 years',
    adoptionUsers: 18700,
    totalCapacity: 25000,
    approvalRate: 98,
    complaintsCount: 3,
    status: 'LIVE',
    createdAt: '2025-04-18T07:00:00Z',
    lastUpdated: '2026-01-30T15:30:00Z',
    performance: {
      monthlyApplications: 980,
      averageTicketSize: 0,
      disbursementTime: 'Instant',
      defaultRate: 0,
      customerSatisfaction: 4.9,
    },
    features: [
      'Tax deduction under 80C',
      'Guaranteed returns',
      'Premature withdrawal after 1 year',
      'Loan against FD available',
    ],
    eligibility: {
      minAge: 18,
      maxAge: 100,
      minIncome: 0,
      minCreditScore: 0,
    },
  },
  {
    id: 'SRV-008',
    serviceName: 'Vehicle Loan - Auto Finance',
    category: 'LOAN',
    interestRate: 9.25,
    tenure: '12-84 months',
    adoptionUsers: 6820,
    totalCapacity: 8000,
    approvalRate: 78,
    complaintsCount: 19,
    status: 'LIVE',
    createdAt: '2025-08-22T10:30:00Z',
    lastUpdated: '2026-02-01T12:00:00Z',
    performance: {
      monthlyApplications: 420,
      averageTicketSize: 800000,
      disbursementTime: '48 hours',
      defaultRate: 2.1,
      customerSatisfaction: 4.4,
    },
    features: [
      'Up to 90% on-road price',
      'New & used vehicles',
      'Zero foreclosure charges',
      'Extended warranty option',
    ],
    eligibility: {
      minAge: 21,
      maxAge: 65,
      minIncome: 30000,
      minCreditScore: 670,
    },
  },
  {
    id: 'SRV-009',
    serviceName: 'Education Loan - Study Abroad',
    category: 'LOAN',
    interestRate: 11.5,
    tenure: '5-15 years',
    adoptionUsers: 2340,
    totalCapacity: 3000,
    approvalRate: 62,
    complaintsCount: 8,
    status: 'PAUSED',
    createdAt: '2025-09-15T09:00:00Z',
    lastUpdated: '2026-01-20T11:45:00Z',
    performance: {
      monthlyApplications: 85,
      averageTicketSize: 2500000,
      disbursementTime: '10-14 days',
      defaultRate: 4.5,
      customerSatisfaction: 4.1,
    },
    features: [
      'Up to ₹1.5 Cr loan',
      'Moratorium period during studies',
      'Collateral required above ₹7.5 Lakh',
      'Parent co-applicant allowed',
    ],
    eligibility: {
      minAge: 18,
      maxAge: 35,
      minIncome: 0,
      minCreditScore: 700,
    },
  },
  {
    id: 'SRV-010',
    serviceName: 'Credit Card - Student Plus',
    category: 'CREDIT_CARD',
    interestRate: 40.0,
    tenure: 'Revolving',
    adoptionUsers: 5600,
    totalCapacity: 10000,
    approvalRate: 82,
    complaintsCount: 6,
    status: 'LIVE',
    createdAt: '2025-11-01T08:30:00Z',
    lastUpdated: '2026-02-05T09:00:00Z',
    performance: {
      monthlyApplications: 620,
      averageTicketSize: 0,
      disbursementTime: '3-5 days',
      defaultRate: 2.8,
      customerSatisfaction: 4.5,
    },
    features: [
      'No income proof required',
      '2% cashback on online shopping',
      'EMI conversion on purchases above ₹2500',
      'Fuel surcharge waiver',
    ],
    eligibility: {
      minAge: 18,
      maxAge: 28,
      minIncome: 0,
      minCreditScore: 0,
    },
  },
  {
    id: 'SRV-015',
    serviceName: 'Bluechip Equity Fund',
    category: 'INVESTMENT',
    interestRate: 15.5,
    tenure: '3-5 years',
    adoptionUsers: 5600,
    totalCapacity: 10000,
    approvalRate: 95,
    complaintsCount: 5,
    status: 'LIVE',
    createdAt: '2026-01-10T09:00:00Z',
    lastUpdated: '2026-02-05T11:20:00Z',
    performance: {
      monthlyApplications: 300,
      averageTicketSize: 50000,
      disbursementTime: 'Immediate',
      defaultRate: 0.1,
      customerSatisfaction: 4.8,
    },
    features: [
      'High growth potential',
      'Diversified portfolio',
      'Professional management',
    ],
    eligibility: {
      minAge: 18,
      maxAge: 65,
      minIncome: 25000,
      minCreditScore: 0,
    },
  },
];

// Service categories configuration
export const SERVICE_CATEGORIES = {
  LOAN: {
    label: 'Loan',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: '💰',
  },
  CREDIT_CARD: {
    label: 'Credit Card',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    icon: '💳',
  },
  SAVINGS: {
    label: 'Savings',
    color: 'bg-green-100 text-green-700 border-green-200',
    icon: '🏦',
  },
  INVESTMENT: {
    label: 'Investment',
    color: 'bg-amber-100 text-amber-700 border-amber-200',
    icon: '📈',
  },
};

// Status configuration
export const SERVICE_STATUS = {
  LIVE: {
    label: 'Live',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    dotColor: 'bg-green-500',
  },
  PAUSED: {
    label: 'Paused',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    dotColor: 'bg-amber-500',
  },
  INACTIVE: {
    label: 'Inactive',
    color: 'text-slate-600',
    bgColor: 'bg-slate-50',
    dotColor: 'bg-slate-400',
  },
};

// Helper function to get interest rate competitiveness color
export const getInterestRateColor = (rate, category) => {
  if (category === 'SAVINGS') {
    // For savings, higher is better
    if (rate >= 7.0) return 'text-green-600';
    if (rate >= 5.0) return 'text-amber-600';
    return 'text-red-600';
  } else if (category === 'LOAN') {
    // For loans, lower is better
    if (rate <= 9.0) return 'text-green-600';
    if (rate <= 12.0) return 'text-amber-600';
    return 'text-red-600';
  } else {
    // Credit cards
    if (rate <= 40.0) return 'text-green-600';
    if (rate <= 45.0) return 'text-amber-600';
    return 'text-red-600';
  }
};

// Helper to calculate adoption percentage
export const getAdoptionPercentage = (current, capacity) => {
  return Math.min(Math.round((current / capacity) * 100), 100);
};

// Helper to get approval rate color
export const getApprovalRateColor = (rate) => {
  if (rate >= 80) return 'text-green-600';
  if (rate >= 60) return 'text-amber-600';
  return 'text-red-600';
};
