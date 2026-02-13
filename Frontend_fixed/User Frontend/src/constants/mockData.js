/**
 * Mock Data and Constants
 * Enterprise-level dummy data for development and testing
 */

// Current logged-in user (mock)
export const MOCK_CURRENT_USER = {
  id: 'USER-001',
  email: 'john.doe@gmail.com',
  name: 'John Doe',
  phone: '+91 9876543210',
  role: 'USER',
  cibilScore: 785,
  creditHealth: 'Good',
  existingLoans: 2,
  monthlyEMI: 15240,
  pendingComplaints: 2,
  kyc_status: 'VERIFIED',
  profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  createdAt: '2023-05-15',
  salary: 650000,
  emiRepaymentScore: 9.5,
};

// Mock Banks
export const MOCK_BANKS = [
  {
    id: 'BANK-001',
    name: 'HDFC Bank',
    email: 'support@hdfcbank.com',
    phone: '+91 1860 1800',
    logo: 'https://api.dicebear.com/7.x/initials/svg?seed=HDFC',
    serviceCount: 12,
    userCount: 5420,
    complaintsPending: 3,
    status: 'ACTIVE',
  },
  {
    id: 'BANK-002',
    name: 'ICICI Bank',
    email: 'support@icicibank.com',
    phone: '+91 1860 1616',
    logo: 'https://api.dicebear.com/7.x/initials/svg?seed=ICICI',
    serviceCount: 10,
    userCount: 4890,
    complaintsPending: 1,
    status: 'ACTIVE',
  },
  {
    id: 'BANK-003',
    name: 'Axis Bank',
    email: 'support@axisbank.com',
    phone: '+91 1860 5000',
    logo: 'https://api.dicebear.com/7.x/initials/svg?seed=Axis',
    serviceCount: 11,
    userCount: 3210,
    complaintsPending: 5,
    status: 'ACTIVE',
  },
  {
    id: 'BANK-004',
    name: 'State Bank of India',
    email: 'support@sbi.co.in',
    phone: '+91 1800 1111',
    logo: 'https://api.dicebear.com/7.x/initials/svg?seed=SBI',
    serviceCount: 14,
    userCount: 6500,
    complaintsPending: 2,
    status: 'ACTIVE',
  },
];

// Mock Banking Services
export const MOCK_SERVICES = [
  {
    id: 'SERVICE-001',
    bankId: 'BANK-001',
    bankName: 'HDFC Bank',
    name: 'Personal Loan',
    type: 'LOAN',
    interestRate: 8.5,
    tenureMonths: 60,
    minCIBIL: 700,
    maxCIBIL: 900,
    status: 'ACTIVE',
    usersApplied: 234,
    description: 'Quick personal loan with minimal documentation',
    eligibilityRules: [
      'CIBIL Score: 700+',
      'Age: 21-60 years',
      'Income: ₹3 Lakhs+ per annum',
      'Employment: 2+ years',
    ],
  },
  {
    id: 'SERVICE-002',
    bankId: 'BANK-002',
    bankName: 'ICICI Bank',
    name: 'Premium Credit Card',
    type: 'CREDIT_CARD',
    interestRate: 18.5,
    tenureMonths: 0,
    minCIBIL: 720,
    maxCIBIL: 900,
    status: 'ACTIVE',
    usersApplied: 156,
    description: 'Premium credit card with rewards and benefits',
    eligibilityRules: [
      'CIBIL Score: 720+',
      'Age: 23-65 years',
      'Income: ₹5 Lakhs+ per annum',
    ],
  },
  {
    id: 'SERVICE-003',
    bankId: 'BANK-001',
    bankName: 'HDFC Bank',
    name: 'Home Loan',
    type: 'LOAN',
    interestRate: 7.2,
    tenureMonths: 360,
    minCIBIL: 750,
    maxCIBIL: 900,
    status: 'ACTIVE',
    usersApplied: 89,
    description: 'Affordable home loan for your dream house',
    eligibilityRules: [
      'CIBIL Score: 750+',
      'Age: 25-65 years',
      'Income: ₹10 Lakhs+ per annum',
      'Employment: Permanent',
    ],
  },
  {
    id: 'SERVICE-004',
    bankId: 'BANK-003',
    bankName: 'Axis Bank',
    name: 'Business Loan',
    type: 'LOAN',
    interestRate: 10.5,
    tenureMonths: 84,
    minCIBIL: 680,
    maxCIBIL: 900,
    status: 'ACTIVE',
    usersApplied: 45,
    description: 'Flexible business loan for entrepreneurs',
    eligibilityRules: [
      'CIBIL Score: 680+',
      'Business Age: 2+ years',
      'Annual Turnover: ₹20 Lakhs+',
    ],
  },
  {
    id: 'SERVICE-005',
    bankId: 'BANK-004',
    bankName: 'State Bank of India',
    name: 'Savings Account',
    type: 'ACCOUNT',
    interestRate: 2.75,
    tenureMonths: 0,
    minCIBIL: 0,
    maxCIBIL: 900,
    status: 'ACTIVE',
    usersApplied: 890,
    description: 'Basic savings account with attractive interest rates',
    eligibilityRules: ['Age: 18+ years', 'Valid Government ID'],
  },
  {
    id: 'SERVICE-006',
    bankId: 'BANK-002',
    bankName: 'ICICI Bank',
    name: 'Auto Loan',
    type: 'LOAN',
    interestRate: 9.2,
    tenureMonths: 84,
    minCIBIL: 700,
    maxCIBIL: 900,
    status: 'ACTIVE',
    usersApplied: 123,
    description: 'Fast approval auto loan for your vehicle',
    eligibilityRules: [
      'CIBIL Score: 700+',
      'Age: 23-70 years',
      'Income: ₹4 Lakhs+ per annum',
    ],
  },
];

// Mock CIBIL Score History
export const MOCK_CIBIL_HISTORY = [
  { month: 'Aug 2024', score: 740, date: '2024-08-01' },
  { month: 'Sep 2024', score: 752, date: '2024-09-01' },
  { month: 'Oct 2024', score: 748, date: '2024-10-01' },
  { month: 'Nov 2024', score: 765, date: '2024-11-01' },
  { month: 'Dec 2024', score: 775, date: '2024-12-01' },
  { month: 'Jan 2025', score: 785, date: '2025-01-01' },
  { month: 'Feb 2025', score: 795, date: '2025-02-01' },
];

// Mock Notifications (User)
export const MOCK_NOTIFICATIONS = [
  {
    id: 'NOTIF-001',
    title: 'Loan Application Approved',
    message: 'Your personal loan of ₹5L has been approved.',
    time: '2 hours ago',
    unread: true,
    iconType: 'success',
    serviceId: 'APP-001',
    route: '/services',
  },
  {
    id: 'NOTIF-002',
    title: 'Credit Score Updated',
    message: 'Your CIBIL score has increased by 10 points.',
    time: '1 day ago',
    unread: true,
    iconType: 'trend',
    route: '/cibil-details',
  },
  {
    id: 'NOTIF-003',
    title: 'New Credit Card Offer',
    message: 'Pre-approved offer: Premium Credit Card with 5% cashback.',
    time: '2 days ago',
    unread: false,
    iconType: 'card',
    route: '/marketplace',
  },
];

// Mock Recommendations
export const MOCK_RECOMMENDATIONS = [
  {
    id: 'REC-001',
    service: MOCK_SERVICES[0],
    reason: 'Excellent CIBIL score and consistent EMI payment history',
    score: 95,
    aiExplanation:
      'Based on your excellent credit profile with a CIBIL score of 785 and 2 years of perfect EMI payment history, we recommend this personal loan. Your debt-to-income ratio is healthy at 2.3%, and your salary credit pattern shows consistent monthly deposits of ₹54,166. This loan would help you diversify your credit portfolio and maintain a healthy credit mix.',
  },
  {
    id: 'REC-002',
    service: MOCK_SERVICES[1],
    reason: 'Good income and responsible credit usage',
    score: 88,
    aiExplanation:
      'Your income level of ₹6.5L annually qualifies you for our premium credit card. The card offers 5X rewards on travel and dining, matching your transaction patterns. You maintain good cash flow and typically settle bills on time, making you an ideal candidate.',
  },
  {
    id: 'REC-003',
    service: MOCK_SERVICES[4],
    reason: 'Build additional credit history',
    score: 82,
    aiExplanation:
      'Opening an additional savings account can help diversify your banking relationships and improve your overall credit profile. This basic savings account offers competitive interest rates and has zero maintenance fees.',
  },
];

// Mock Active Services (User has applied/registered)
export const MOCK_USER_ACTIVE_SERVICES = [
  {
    id: 'APP-001',
    serviceId: 'SERVICE-001',
    bankName: 'HDFC Bank',
    serviceName: 'Personal Loan',
    status: 'APPROVED',
    appliedAt: '2024-12-10',
    approvedAt: '2024-12-15',
    loanAmount: 500000,
    monthlyEMI: 9840,
    remainingTenure: 48,
  },
  {
    id: 'APP-002',
    serviceId: 'SERVICE-002',
    bankName: 'ICICI Bank',
    serviceName: 'Premium Credit Card',
    status: 'APPROVED',
    appliedAt: '2024-11-20',
    approvedAt: '2024-12-01',
    creditLimit: 300000,
    usedAmount: 45000,
    dueAmount: 15000,
  },
];

// Mock Complaints
export const MOCK_COMPLAINTS = [
  {
    id: 'COMP-001',
    userId: 'USER-001',
    bankId: 'BANK-001',
    bankName: 'HDFC Bank',
    serviceId: 'SERVICE-001',
    serviceName: 'Personal Loan',
    title: 'Delayed Loan Disbursal',
    description:
      'Loan was approved on 15th Dec but disbursed only on 22nd Dec. Expected faster processing.',
    status: 'IN_PROGRESS',
    priority: 3,
    createdAt: '2024-12-20',
    updatedAt: '2025-02-01',
    resolution: 'Our team is reviewing the case. You will receive compensation for the delay.',
  },
  {
    id: 'COMP-002',
    userId: 'USER-001',
    bankId: 'BANK-002',
    bankName: 'ICICI Bank',
    serviceId: 'SERVICE-002',
    serviceName: 'Premium Credit Card',
    title: 'Unauthorized Transaction Alert',
    description: 'Received transaction alert for ₹50,000 that I did not authorize.',
    status: 'OPEN',
    priority: 5,
    createdAt: '2025-02-01',
    updatedAt: '2025-02-01',
    resolution: null,
  },
];

// Mock User Applications History
export const MOCK_APPLICATIONS_HISTORY = [
  {
    id: 'APP-HIST-001',
    serviceId: 'SERVICE-003',
    bankName: 'HDFC Bank',
    serviceName: 'Home Loan',
    status: 'REJECTED',
    appliedAt: '2024-10-05',
    reason: 'Below minimum loan amount requirement',
  },
  {
    id: 'APP-HIST-002',
    serviceId: 'SERVICE-004',
    bankName: 'Axis Bank',
    serviceName: 'Business Loan',
    status: 'PENDING',
    appliedAt: '2025-01-15',
    reason: 'Under review - waiting for document verification',
  },
];

// Credit Health Breakdown
export const MOCK_CREDIT_BREAKDOWN = {
  paymentHistory: 95,
  creditUtilization: 35,
  creditMix: 70,
  accountAge: 85,
  inquiries: 80,
};

// Dashboard Statistics
export const MOCK_DASHBOARD_STATS = {
  totalUsers: 25430,
  totalBanks: 4,
  totalServices: 47,
  totalApplications: 12543,
  totalComplaints: 1243,
  averageCIBIL: 762,
  activeLoans: 8943,
};

// Credit Health Indicators
export const CREDIT_HEALTH_INDICATORS = {
  EXCELLENT: { label: 'Excellent', color: '#10b981', scoreRange: [800, 900] },
  GOOD: { label: 'Good', color: '#3b82f6', scoreRange: [750, 799] },
  FAIR: { label: 'Fair', color: '#f59e0b', scoreRange: [650, 749] },
  POOR: { label: 'Poor', color: '#ef4444', scoreRange: [300, 649] },
};

// Service Types
export const SERVICE_TYPES = {
  LOAN: 'Personal Loan',
  HOME_LOAN: 'Home Loan',
  AUTO_LOAN: 'Auto Loan',
  CREDIT_CARD: 'Credit Card',
  ACCOUNT: 'Savings Account',
  BUSINESS_LOAN: 'Business Loan',
};

// Complaint Status Labels
export const COMPLAINT_STATUS = {
  OPEN: { label: 'Open', color: '#ef4444', badge: 'red' },
  IN_PROGRESS: { label: 'In Progress', color: '#f59e0b', badge: 'amber' },
  RESOLVED: { label: 'Resolved', color: '#10b981', badge: 'green' },
};

// Application Status Labels
export const APPLICATION_STATUS = {
  PENDING: { label: 'Pending', color: '#f59e0b', badge: 'amber' },
  APPROVED: { label: 'Approved', color: '#10b981', badge: 'green' },
  REJECTED: { label: 'Rejected', color: '#ef4444', badge: 'red' },
};
