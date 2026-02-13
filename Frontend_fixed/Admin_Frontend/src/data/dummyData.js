/**
 * Dummy Data for Admin Dashboard
 * This file contains mock data for development and testing
 * Replace with real API calls in production
 */

// TODO: REPLACE WITH API CALL
// GET /api/dashboard/banks
// Purpose: Fetch all banks with their metrics
// Expected Response: Array<{id, name, code, logo, status, userCount, serviceCount, complaintCount, joinDate, monthlyGrowth}>

export const BANKS_DATA = [
  {
    id: 1,
    name: 'State Bank of India',
    code: 'SBI',
    logo: '🏦',
    status: 'active',
    userCount: 4200,
    serviceCount: 12,
    complaintCount: 8,
    joinDate: '2024-01-15',
    monthlyGrowth: 12,
  },
  {
    id: 2,
    name: 'HDFC Bank',
    code: 'HDFC',
    logo: '🏛️',
    status: 'active',
    userCount: 3850,
    serviceCount: 15,
    complaintCount: 5,
    joinDate: '2024-02-10',
    monthlyGrowth: 8,
  },
  {
    id: 3,
    name: 'ICICI Bank',
    code: 'ICICI',
    logo: '🏢',
    status: 'active',
    userCount: 3200,
    serviceCount: 10,
    complaintCount: 12,
    joinDate: '2024-01-20',
    monthlyGrowth: 15,
  },
  {
    id: 4,
    name: 'Axis Bank',
    code: 'AXIS',
    logo: '🏪',
    status: 'active',
    userCount: 2800,
    serviceCount: 8,
    complaintCount: 3,
    joinDate: '2024-03-05',
    monthlyGrowth: 18,
  },
  {
    id: 5,
    name: 'Kotak Mahindra Bank',
    code: 'KOTAK',
    logo: '🏬',
    status: 'active',
    userCount: 2400,
    serviceCount: 9,
    complaintCount: 6,
    joinDate: '2024-03-12',
    monthlyGrowth: 22,
  },
  {
    id: 6,
    name: 'Federal Bank',
    code: 'FBL',
    logo: '🏭',
    status: 'active',
    userCount: 1200,
    serviceCount: 5,
    complaintCount: 2,
    joinDate: '2024-04-01',
    monthlyGrowth: 25,
  },
  {
    id: 7,
    name: 'Yes Bank',
    code: 'YES',
    logo: '✓',
    status: 'pending',
    userCount: 0,
    serviceCount: 0,
    complaintCount: 0,
    joinDate: '2024-04-20',
    monthlyGrowth: 0,
  },
  {
    id: 8,
    name: 'Standard Chartered',
    code: 'SCB',
    logo: '🌍',
    status: 'active',
    userCount: 890,
    serviceCount: 4,
    complaintCount: 1,
    joinDate: '2024-02-28',
    monthlyGrowth: 5,
  },
];

// TODO: REPLACE WITH API CALL
// GET /api/services
// Purpose: Fetch all services across all banks
// Expected Response: Array<{id, name, type, bankId, bankName, adoptionCount, interestRate, status, createdDate, minCibil, maxCibil}>

export const SERVICES_DATA = [
  {
    id: 1,
    name: 'Personal Loan',
    type: 'loans',
    bankId: 1,
    bankName: 'State Bank of India',
    adoptionCount: 420,
    interestRate: 9.5,
    status: 'active',
    createdDate: '2024-01-20',
    minCibil: 600,
    maxCibil: 900,
  },
  {
    id: 2,
    name: 'Home Loan',
    type: 'loans',
    bankId: 1,
    bankName: 'State Bank of India',
    adoptionCount: 320,
    interestRate: 6.8,
    status: 'active',
    createdDate: '2024-01-22',
    minCibil: 650,
    maxCibil: 900,
  },
  {
    id: 3,
    name: 'Premium Credit Card',
    type: 'cards',
    bankId: 2,
    bankName: 'HDFC Bank',
    adoptionCount: 280,
    interestRate: 2.5,
    status: 'active',
    createdDate: '2024-02-15',
    minCibil: 700,
    maxCibil: 900,
  },
  {
    id: 4,
    name: 'Savings Account',
    type: 'savings',
    bankId: 3,
    bankName: 'ICICI Bank',
    adoptionCount: 650,
    interestRate: 3.5,
    status: 'active',
    createdDate: '2024-01-25',
    minCibil: 500,
    maxCibil: 900,
  },
  {
    id: 5,
    name: 'Auto Loan',
    type: 'loans',
    bankId: 4,
    bankName: 'Axis Bank',
    adoptionCount: 180,
    interestRate: 7.5,
    status: 'active',
    createdDate: '2024-03-10',
    minCibil: 600,
    maxCibil: 900,
  },
  {
    id: 6,
    name: 'Business Loan',
    type: 'loans',
    bankId: 2,
    bankName: 'HDFC Bank',
    adoptionCount: 95,
    interestRate: 10.5,
    status: 'active',
    createdDate: '2024-02-20',
    minCibil: 680,
    maxCibil: 900,
  },
  {
    id: 7,
    name: 'Fixed Deposit',
    type: 'fd',
    bankId: 5,
    bankName: 'Kotak Mahindra Bank',
    adoptionCount: 320,
    interestRate: 5.5,
    status: 'active',
    createdDate: '2024-03-15',
    minCibil: 550,
    maxCibil: 900,
  },
  {
    id: 8,
    name: 'Student Credit Card',
    type: 'cards',
    bankId: 1,
    bankName: 'State Bank of India',
    adoptionCount: 150,
    interestRate: 0,
    status: 'active',
    createdDate: '2024-04-01',
    minCibil: 500,
    maxCibil: 750,
  },
];

export const USERS_DATA = [
  {
    id: 'USR001',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91-98765-43210',
    cibilScore: 785,
    activeServices: 3,
    status: 'active',
    joinDate: '2024-01-10',
  },
  {
    id: 'USR002',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91-98765-43211',
    cibilScore: 650,
    activeServices: 2,
    status: 'active',
    joinDate: '2024-01-15',
  },
  {
    id: 'USR003',
    name: 'Amit Patel',
    email: 'amit.patel@email.com',
    phone: '+91-98765-43212',
    cibilScore: 720,
    activeServices: 4,
    status: 'active',
    joinDate: '2024-02-01',
  },
  {
    id: 'USR004',
    name: 'Sneha Gupta',
    email: 'sneha.gupta@email.com',
    phone: '+91-98765-43213',
    cibilScore: 580,
    activeServices: 1,
    status: 'active',
    joinDate: '2024-02-10',
  },
  {
    id: 'USR005',
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    phone: '+91-98765-43214',
    cibilScore: 800,
    activeServices: 5,
    status: 'active',
    joinDate: '2024-01-20',
  },
  {
    id: 'USR006',
    name: 'Neha Desai',
    email: 'neha.desai@email.com',
    phone: '+91-98765-43215',
    cibilScore: 695,
    activeServices: 2,
    status: 'suspended',
    joinDate: '2024-03-01',
  },
  {
    id: 'USR007',
    name: 'Rohan Verma',
    email: 'rohan.verma@email.com',
    phone: '+91-98765-43216',
    cibilScore: 620,
    activeServices: 1,
    status: 'active',
    joinDate: '2024-03-15',
  },
  {
    id: 'USR008',
    name: 'Anjali Nair',
    email: 'anjali.nair@email.com',
    phone: '+91-98765-43217',
    cibilScore: 750,
    activeServices: 3,
    status: 'active',
    joinDate: '2024-04-01',
  },
];

// TODO: REPLACE WITH API CALL
// GET /api/dashboard/complaints
// Purpose: Fetch complaint summary data for overview
// Expected Response: Array<{id, userId, userName, bankName, complaintType, status, date, priority}>

export const COMPLAINTS_DATA = [
  {
    id: 'CMP001',
    userId: 'USR001',
    userName: 'Rajesh Kumar',
    bankName: 'State Bank of India',
    subject: 'Delayed loan processing',
    description: 'Loan application is pending for more than 2 weeks',
    status: 'open',
    severity: 'high',
    createdDate: '2024-04-18',
    resolvedDate: null,
  },
  {
    id: 'CMP002',
    userId: 'USR003',
    userName: 'Amit Patel',
    bankName: 'HDFC Bank',
    subject: 'Credit card interest charge dispute',
    description: 'Charged extra interest on the current balance',
    status: 'in_progress',
    severity: 'medium',
    createdDate: '2024-04-15',
    resolvedDate: null,
  },
  {
    id: 'CMP003',
    userId: 'USR002',
    userName: 'Priya Sharma',
    bankName: 'ICICI Bank',
    subject: 'Account verification issue',
    description: 'KYC documents not being processed',
    status: 'resolved',
    severity: 'critical',
    createdDate: '2024-04-10',
    resolvedDate: '2024-04-16',
  },
  {
    id: 'CMP004',
    userId: 'USR005',
    userName: 'Vikram Singh',
    bankName: 'Axis Bank',
    subject: 'Wrong service recommendation',
    description: 'Service recommended is not applicable for my profile',
    status: 'open',
    severity: 'low',
    createdDate: '2024-04-19',
    resolvedDate: null,
  },
  {
    id: 'CMP005',
    userId: 'USR007',
    userName: 'Rohan Verma',
    bankName: 'State Bank of India',
    subject: 'Unable to upload documents',
    description: 'Document upload feature not working',
    status: 'in_progress',
    severity: 'high',
    createdDate: '2024-04-17',
    resolvedDate: null,
  },
  {
    id: 'CMP006',
    userId: 'USR004',
    userName: 'Sneha Gupta',
    bankName: 'Kotak Mahindra Bank',
    subject: 'Low CIBIL score eligibility',
    description: 'Eligible services are very limited',
    status: 'resolved',
    severity: 'medium',
    createdDate: '2024-04-12',
    resolvedDate: '2024-04-14',
  },
];

export const RECENT_ACTIVITIES = [
  {
    id: 'ACT001',
    bank: 'State Bank of India',
    action: 'Published 2 New Loan Services',
    type: 'service_published',
    time: '2 mins ago',
    color: 'bg-indigo-50',
    timestamp: new Date(Date.now() - 2 * 60 * 1000),
  },
  {
    id: 'ACT002',
    bank: 'Axis Bank',
    action: 'Resolved 5 Customer Complaints',
    type: 'complaint_resolved',
    time: '15 mins ago',
    color: 'bg-emerald-50',
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
  },
  {
    id: 'ACT003',
    bank: 'HDFC Bank',
    action: 'Updated Interest Rates',
    type: 'rate_update',
    time: '1 hour ago',
    color: 'bg-sky-50',
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
  },
  {
    id: 'ACT004',
    bank: 'DBS Bank',
    action: 'Onboarded to FinBroker',
    type: 'user_onboarded',
    time: '4 hours ago',
    color: 'bg-slate-50',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: 'ACT005',
    bank: 'ICICI Bank',
    action: 'Published 1 New Credit Card Service',
    type: 'service_published',
    time: '5 hours ago',
    color: 'bg-indigo-50',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: 'ACT006',
    bank: 'Kotak Mahindra Bank',
    action: 'Onboarded 150 New Users',
    type: 'user_onboarded',
    time: '1 day ago',
    color: 'bg-slate-50',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
];

// TODO: REPLACE WITH API CALL
// GET /api/dashboard/ecosystem
// Purpose: Fetch service ecosystem distribution by category
// Expected Response: Array<{category: string, percentage: number}>

export const ECOSYSTEM_DATA = [
  { name: 'Loans', value: 1210, color: '#4f46e5' },
  { name: 'Credit Cards', value: 430, color: '#0ea5e9' },
  { name: 'Savings', value: 650, color: '#10b981' },
  { name: 'FD', value: 320, color: '#f59e0b' },
];

// TODO: REPLACE WITH API CALL
// GET /api/dashboard/cibil-distribution
// Purpose: Fetch CIBIL score distribution across user base
// Expected Response: Array<{range: string, users: number, percentage: number}>

export const CIBIL_DISTRIBUTION = [
  { range: '300-500', count: 450, percentage: 5 },
  { range: '500-600', count: 1850, percentage: 22 },
  { range: '600-700', count: 3200, percentage: 38 },
  { range: '700-800', count: 2100, percentage: 25 },
  { range: '800-900', count: 800, percentage: 10 },
];

// TODO: REPLACE WITH API CALL
// GET /api/dashboard/user-growth
// Purpose: Fetch user growth metrics over time for trend analysis
// Expected Response: Array<{month: string, users: number, newUsers: number, growth: number}>

export const USER_GROWTH_DATA = [
  { month: 'Jan', users: 2400, services: 45, complaints: 12 },
  { month: 'Feb', users: 4500, services: 78, complaints: 18 },
  { month: 'Mar', users: 8200, services: 125, complaints: 35 },
  { month: 'Apr', users: 12800, services: 142, complaints: 52 },
  { month: 'May', users: 18500, services: 156, complaints: 68 },
  { month: 'Jun', users: 24800, services: 185, complaints: 85 },
];

// TODO: REPLACE WITH API CALL
// GET /api/dashboard/bank-adoption
// Purpose: Fetch bank adoption rates across the platform
// Expected Response: Array<{bankName: string, adoptionRate: number}>

export const BANK_ADOPTION = [
  { bankName: 'SBI', adoptionRate: 78 },
  { bankName: 'HDFC', adoptionRate: 72 },
  { bankName: 'ICICI', adoptionRate: 85 },
  { bankName: 'Axis', adoptionRate: 68 },
  { bankName: 'Kotak', adoptionRate: 75 },
  { bankName: 'Federal', adoptionRate: 82 },
];

// TODO: REPLACE WITH API CALL
// GET /api/dashboard/metrics
// Purpose: Fetch key platform metrics for dashboard cards
// Expected Response: Array<{title: string, value: string, icon: string, color: string, trend: object}>

export const STATS_CARDS_DATA = [
  {
    title: 'Onboarded Banks',
    value: '18',
    icon: '🏦',
    color: 'bg-slate-900',
    trend: { value: 8, isPositive: true },
  },
  {
    title: 'Global Users',
    value: '24.8k',
    icon: '👥',
    color: 'bg-indigo-600',
    trend: { value: 12, isPositive: true },
  },
  {
    title: 'Platform Products',
    value: '185',
    icon: '📊',
    color: 'bg-sky-500',
    trend: { value: 45, isPositive: true },
  },
];

// TODO: REPLACE WITH API CALL
// GET /api/applications/banks
// Purpose: Fetch all bank onboarding applications
// Query Parameters: status (pending|approved|rejected), page, limit
// Expected Response: Array<{id, bankName, licenseNumber, email, phone, address, city, state, pincode, status, submissionDate, approvalDate?, rejectionReason?}>

export const BANK_APPLICATIONS_DATA = [
  {
    id: 'BANK_APP_001',
    bankId: 3,  // numeric ID used for API calls: PUT /api/bank/approve/{bankId}
    bankName: 'Punjab National Bank',
    licenseNumber: 'LIC-PNB-2024-001',
    contactEmail: 'registration@pnbbank.com',
    contactPerson: 'Rohit Sharma',
    status: 'pending',
    createdDate: '2024-04-20',
    appliedDate: '2024-04-20',
  },
  {
    id: 'BANK_APP_002',
    bankId: 4,  // numeric ID used for API calls: PUT /api/bank/approve/{bankId}
    bankName: 'IndusInd Bank',
    licenseNumber: 'LIC-INDUSIND-2024-002',
    contactEmail: 'admin@indusindbank.com',
    contactPerson: 'Priya Desai',
    status: 'pending',
    createdDate: '2024-04-19',
    appliedDate: '2024-04-19',
  },
  {
    id: 'BANK_APP_003',
    bankId: 5,
    bankName: 'RBL Bank',
    licenseNumber: 'LIC-RBL-2024-003',
    contactEmail: 'onboard@rblbank.com',
    contactPerson: 'Anil Kumar',
    status: 'approved',
    createdDate: '2024-04-15',
    appliedDate: '2024-04-15',
    approvalDate: '2024-04-17',
  },
  {
    id: 'BANK_APP_004',
    bankId: 6,
    bankName: 'Bandhan Bank',
    licenseNumber: 'LIC-BANDHAN-2024-004',
    contactEmail: 'support@bandhanbank.com',
    contactPerson: 'Vikas Patel',
    status: 'rejected',
    createdDate: '2024-04-10',
    appliedDate: '2024-04-10',
    rejectionReason: 'Incomplete documentation provided',
    rejectionDate: '2024-04-13',
  },
];

// TODO: REPLACE WITH API CALL
// GET /api/applications/kyc
// Purpose: Fetch all user KYC applications
// Query Parameters: status (pending|approved|rejected), page, limit
// Expected Response: Array<{id, userId, userName, email, panNumber, aadharNumber, cibilScore, monthlyIncome, status, submissionDate, approvalDate?, rejectionReason?}>

export const USER_KYC_APPLICATIONS_DATA = [
  {
    id: 'KYC_APP_001',
    userName: 'Arjun Malhotra',
    email: 'arjun.malhotra@email.com',
    panCard: '/images/pan-arjun.jpg',
    annualIncome: '₹15,00,000',
    occupation: 'Software Engineer',
    panNumber: 'BVXPK8290K',
    status: 'pending',
    submittedDate: '2024-04-21',
  },
  {
    id: 'KYC_APP_002',
    userName: 'Divya Singh',
    email: 'divya.singh@email.com',
    panCard: '/images/pan-divya.jpg',
    annualIncome: '₹25,00,000',
    occupation: 'Business Owner',
    panNumber: 'AQWPR5921M',
    status: 'pending',
    submittedDate: '2024-04-21',
  },
  {
    id: 'KYC_APP_003',
    userName: 'Karan Verma',
    email: 'karan.verma@email.com',
    panCard: '/images/pan-karan.jpg',
    annualIncome: '₹8,50,000',
    occupation: 'Consultant',
    panNumber: 'CTYPI7845N',
    status: 'approved',
    submittedDate: '2024-04-18',
    approvalDate: '2024-04-20',
  },
  {
    id: 'KYC_APP_004',
    userName: 'Sneha Desai',
    email: 'sneha.desai@email.com',
    panCard: '/images/pan-sneha.jpg',
    annualIncome: '₹6,00,000',
    occupation: 'Freelancer',
    panNumber: 'DWQNS4512O',
    status: 'rejected',
    submittedDate: '2024-04-12',
    rejectionReason: 'PAN card details do not match with provided personal information',
    rejectionDate: '2024-04-15',
  },
  {
    id: 'KYC_APP_005',
    userName: 'Nikhil Joshi',
    email: 'nikhil.joshi@email.com',
    panCard: '/images/pan-nikhil.jpg',
    annualIncome: '₹12,00,000',
    occupation: 'Finance Manager',
    panNumber: 'EPVTN6823P',
    status: 'approved',
    submittedDate: '2024-04-16',
    approvalDate: '2024-04-18',
  },
];
