/**
 * Constants for the Admin Dashboard
 */

// Status color mappings
export const STATUS_COLORS = {
  active: 'success',
  pending: 'warning',
  inactive: 'danger',
  suspended: 'danger',
  open: 'danger',
  in_progress: 'warning',
  resolved: 'success',
  draft: 'warning',
};

// Service type labels
export const SERVICE_TYPES = {
  loans: 'Personal Loans',
  cards: 'Credit Cards',
  savings: 'Savings Accounts',
  fd: 'Fixed Deposits',
};

// CIBIL score ranges
export const CIBIL_RANGES = {
  poor: { min: 300, max: 550, label: 'Poor', color: 'danger' },
  fair: { min: 550, max: 700, label: 'Fair', color: 'warning' },
  good: { min: 700, max: 800, label: 'Good', color: 'info' },
  excellent: { min: 800, max: 900, label: 'Excellent', color: 'success' },
};

// Severity levels for complaints
export const SEVERITY_LEVELS = {
  low: { label: 'Low', color: 'default' },
  medium: { label: 'Medium', color: 'info' },
  high: { label: 'High', color: 'warning' },
  critical: { label: 'Critical', color: 'danger' },
};

// Bank status labels
export const BANK_STATUS = {
  active: { label: 'Active', color: 'success' },
  pending: { label: 'Pending', color: 'warning' },
  inactive: { label: 'Inactive', color: 'danger' },
  suspended: { label: 'Suspended', color: 'danger' },
};

// Complaint status labels
export const COMPLAINT_STATUS = {
  open: { label: 'Open', color: 'danger' },
  in_progress: { label: 'In Progress', color: 'warning' },
  resolved: { label: 'Resolved', color: 'success' },
};

// Activity types
export const ACTIVITY_TYPES = {
  service_published: 'Service Published',
  complaint_resolved: 'Complaint Resolved',
  user_onboarded: 'User Onboarded',
  rate_update: 'Rate Updated',
};

// API Endpoints (to be replaced with actual endpoints)
export const API_ENDPOINTS = {
  // Dashboard
  DASHBOARD_STATS: '/api/admin/dashboard/stats',
  
  // Banks
  BANKS_LIST: '/api/admin/banks',
  BANKS_DETAIL: '/api/admin/banks/:id',
  BANKS_METRICS: '/api/admin/banks/:id/metrics',
  
  // Services
  SERVICES_LIST: '/api/admin/services',
  SERVICES_DETAIL: '/api/admin/services/:id',
  
  // Users
  USERS_LIST: '/api/admin/users',
  USERS_DETAIL: '/api/admin/users/:id',
  
  // Complaints
  COMPLAINTS_LIST: '/api/admin/complaints',
  COMPLAINTS_DETAIL: '/api/admin/complaints/:id',
  COMPLAINTS_UPDATE: '/api/admin/complaints/:id/status',
  
  // Analytics
  ANALYTICS_GROWTH: '/api/admin/analytics/growth',
  ANALYTICS_CIBIL: '/api/admin/analytics/cibil-distribution',
  ANALYTICS_ADOPTION: '/api/admin/analytics/adoption',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
};

// Date formats
export const DATE_FORMATS = {
  SHORT: 'dd/MM/yyyy',
  LONG: 'dd MMM yyyy',
  FULL: 'dd MMMM yyyy',
  TIME: 'HH:mm',
  DATETIME: 'dd MMM yyyy HH:mm',
};

export default {
  STATUS_COLORS,
  SERVICE_TYPES,
  CIBIL_RANGES,
  SEVERITY_LEVELS,
  BANK_STATUS,
  COMPLAINT_STATUS,
  ACTIVITY_TYPES,
  API_ENDPOINTS,
  PAGINATION,
  DATE_FORMATS,
};
