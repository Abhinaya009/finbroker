/**
 * Dummy data for bank applications
 * Includes applications with various statuses and types
 */

export const mockApplications = [
  {
    id: 'APP-001',
    userId: 'USR-501',
    userName: 'Rajesh Kumar',
    userEmail: 'rajesh.kumar@email.com',
    userPhone: '+91-9876543210',
    type: 'savings',
    status: 'pending',
    submittedDate: '2026-02-01T10:30:00Z',
    lastUpdated: '2026-02-01T10:30:00Z',
    adminVerified: false,
    adminVerificationDate: null,
    adminNotes: '',
    documents: [
      { id: 'doc-1', name: 'PAN Card', type: 'pdf', uploadedDate: '2026-02-01', status: 'verified' },
      { id: 'doc-2', name: 'Aadhar Card', type: 'pdf', uploadedDate: '2026-02-01', status: 'verified' },
      { id: 'doc-3', name: 'Address Proof', type: 'pdf', uploadedDate: '2026-02-01', status: 'pending' },
    ],
    userInfo: {
      dateOfBirth: '1990-05-15',
      address: '123 Main Street, Mumbai, MH 400001',
      occupation: 'Software Engineer',
      annualIncome: 1200000,
      employerName: 'Tech Solutions Pvt Ltd',
    },
    auditTrail: [
      {
        action: 'Application submitted',
        timestamp: '2026-02-01T10:30:00Z',
        actor: 'System',
        notes: 'Initial application submission',
      },
    ],
  },
  {
    id: 'APP-002',
    userId: 'USR-502',
    userName: 'Priya Sharma',
    userEmail: 'priya.sharma@email.com',
    userPhone: '+91-9876543211',
    type: 'current',
    status: 'admin_verified',
    submittedDate: '2026-01-28T14:20:00Z',
    lastUpdated: '2026-02-02T09:15:00Z',
    adminVerified: true,
    adminVerificationDate: '2026-02-02T09:15:00Z',
    adminNotes: 'All documents verified. Applicant has good credit profile.',
    documents: [
      { id: 'doc-4', name: 'PAN Card', type: 'pdf', uploadedDate: '2026-01-28', status: 'verified' },
      { id: 'doc-5', name: 'Aadhar Card', type: 'pdf', uploadedDate: '2026-01-28', status: 'verified' },
      { id: 'doc-6', name: 'Bank Statement', type: 'pdf', uploadedDate: '2026-01-28', status: 'verified' },
      { id: 'doc-7', name: 'ITR', type: 'pdf', uploadedDate: '2026-01-28', status: 'verified' },
    ],
    userInfo: {
      dateOfBirth: '1988-08-22',
      address: '456 Oak Avenue, Bangalore, KA 560001',
      occupation: 'Financial Analyst',
      annualIncome: 1500000,
      employerName: 'Capital Advisors Ltd',
    },
    auditTrail: [
      {
        action: 'Application submitted',
        timestamp: '2026-01-28T14:20:00Z',
        actor: 'System',
        notes: 'Initial submission',
      },
      {
        action: 'Application verified by admin',
        timestamp: '2026-02-02T09:15:00Z',
        actor: 'Admin - John Smith',
        notes: 'All documents approved',
      },
    ],
  },
  {
    id: 'APP-003',
    userId: 'USR-503',
    userName: 'Amit Patel',
    userEmail: 'amit.patel@email.com',
    userPhone: '+91-9876543212',
    type: 'savings',
    status: 'approved',
    submittedDate: '2026-01-25T08:45:00Z',
    lastUpdated: '2026-02-03T11:30:00Z',
    adminVerified: true,
    adminVerificationDate: '2026-02-01T16:20:00Z',
    adminNotes: 'Approved - Eligible for premium savings account',
    documents: [
      { id: 'doc-8', name: 'PAN Card', type: 'pdf', uploadedDate: '2026-01-25', status: 'verified' },
      { id: 'doc-9', name: 'Aadhar Card', type: 'pdf', uploadedDate: '2026-01-25', status: 'verified' },
      { id: 'doc-10', name: 'Employment Letter', type: 'pdf', uploadedDate: '2026-01-25', status: 'verified' },
    ],
    userInfo: {
      dateOfBirth: '1992-03-10',
      address: '789 Elm Street, Delhi, DL 110001',
      occupation: 'Marketing Manager',
      annualIncome: 1000000,
      employerName: 'Global Brands Co',
    },
    auditTrail: [
      {
        action: 'Application submitted',
        timestamp: '2026-01-25T08:45:00Z',
        actor: 'System',
        notes: 'Initial submission',
      },
      {
        action: 'Application verified by admin',
        timestamp: '2026-02-01T16:20:00Z',
        actor: 'Admin - John Smith',
        notes: 'Documents verified',
      },
      {
        action: 'Application approved',
        timestamp: '2026-02-03T11:30:00Z',
        actor: 'Bank Officer - Sarah Wilson',
        notes: 'Account opened successfully',
      },
    ],
  },
  {
    id: 'APP-004',
    userId: 'USR-504',
    userName: 'Neha Gupta',
    userEmail: 'neha.gupta@email.com',
    userPhone: '+91-9876543213',
    type: 'current',
    status: 'rejected',
    submittedDate: '2026-01-20T12:00:00Z',
    lastUpdated: '2026-02-02T14:45:00Z',
    adminVerified: true,
    adminVerificationDate: '2026-02-02T14:45:00Z',
    adminNotes: 'Rejected - Missing required documentation and insufficient credit profile',
    documents: [
      { id: 'doc-11', name: 'PAN Card', type: 'pdf', uploadedDate: '2026-01-20', status: 'verified' },
      { id: 'doc-12', name: 'Address Proof', type: 'pdf', uploadedDate: '2026-01-20', status: 'rejected' },
    ],
    userInfo: {
      dateOfBirth: '1995-07-18',
      address: '321 Pine Road, Hyderabad, TG 500001',
      occupation: 'Student',
      annualIncome: 0,
      employerName: 'Self-employed',
    },
    auditTrail: [
      {
        action: 'Application submitted',
        timestamp: '2026-01-20T12:00:00Z',
        actor: 'System',
        notes: 'Initial submission',
      },
      {
        action: 'More information requested',
        timestamp: '2026-01-25T10:30:00Z',
        actor: 'Admin - John Smith',
        notes: 'Need employment proof and recent bank statement',
      },
      {
        action: 'Application rejected',
        timestamp: '2026-02-02T14:45:00Z',
        actor: 'Bank Officer - Sarah Wilson',
        notes: 'Applicant did not respond to information request',
      },
    ],
  },
  {
    id: 'APP-005',
    userId: 'USR-505',
    userName: 'Vikram Singh',
    userEmail: 'vikram.singh@email.com',
    userPhone: '+91-9876543214',
    type: 'savings',
    status: 'info_requested',
    submittedDate: '2026-02-02T09:30:00Z',
    lastUpdated: '2026-02-03T15:20:00Z',
    adminVerified: false,
    adminVerificationDate: null,
    adminNotes: 'Requested additional documents for verification',
    documents: [
      { id: 'doc-13', name: 'PAN Card', type: 'pdf', uploadedDate: '2026-02-02', status: 'verified' },
      { id: 'doc-14', name: 'Aadhar Card', type: 'pdf', uploadedDate: '2026-02-02', status: 'pending' },
    ],
    userInfo: {
      dateOfBirth: '1987-11-25',
      address: '654 Cedar Lane, Pune, MH 411001',
      occupation: 'Business Owner',
      annualIncome: 2000000,
      employerName: 'Self-employed',
    },
    auditTrail: [
      {
        action: 'Application submitted',
        timestamp: '2026-02-02T09:30:00Z',
        actor: 'System',
        notes: 'Initial submission',
      },
      {
        action: 'More information requested',
        timestamp: '2026-02-03T15:20:00Z',
        actor: 'Admin - John Smith',
        notes: 'Need business registration certificate and last 2 years ITR',
      },
    ],
  },
  {
    id: 'APP-006',
    userId: 'USR-506',
    userName: 'Ananya Verma',
    userEmail: 'ananya.verma@email.com',
    userPhone: '+91-9876543215',
    type: 'current',
    status: 'pending',
    submittedDate: '2026-02-04T13:15:00Z',
    lastUpdated: '2026-02-04T13:15:00Z',
    adminVerified: false,
    adminVerificationDate: null,
    adminNotes: '',
    documents: [
      { id: 'doc-15', name: 'PAN Card', type: 'pdf', uploadedDate: '2026-02-04', status: 'pending' },
      { id: 'doc-16', name: 'Aadhar Card', type: 'pdf', uploadedDate: '2026-02-04', status: 'pending' },
      { id: 'doc-17', name: 'Salary Slip', type: 'pdf', uploadedDate: '2026-02-04', status: 'pending' },
    ],
    userInfo: {
      dateOfBirth: '1993-06-12',
      address: '987 Birch Street, Chennai, TN 600001',
      occupation: 'Software Developer',
      annualIncome: 1350000,
      employerName: 'Tech Innovations Inc',
    },
    auditTrail: [
      {
        action: 'Application submitted',
        timestamp: '2026-02-04T13:15:00Z',
        actor: 'System',
        notes: 'Initial submission',
      },
    ],
  },
];

// Helper function to get status badge color
export const getStatusColor = (status) => {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-800',
    admin_verified: 'bg-blue-100 text-blue-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    info_requested: 'bg-purple-100 text-purple-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

// Helper function to format status
export const formatStatus = (status) => {
  const formatted = {
    pending: 'Pending',
    admin_verified: 'Admin Verified',
    approved: 'Approved',
    rejected: 'Rejected',
    info_requested: 'Info Requested',
  };
  return formatted[status] || status;
};

// Helper function to format application type
export const formatType = (type) => {
  return type === 'savings' ? 'Savings Account' : 'Current Account';
};
