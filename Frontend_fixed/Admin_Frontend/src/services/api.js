/**
 * API Service Layer Template
 * 
 * This file serves as a template for API integration.
 * Replace dummy data imports with actual API calls to backend.
 * 
 * Usage:
 * 1. Replace BASE_URL with your backend API endpoint
 * 2. Implement each function with actual fetch calls
 * 3. Handle errors and loading states
 * 4. Add authentication headers as needed
 */

import {
  STATS_CARDS_DATA,
  USER_GROWTH_DATA,
  ECOSYSTEM_DATA,
  BANK_ADOPTION,
  CIBIL_DISTRIBUTION,
  RECENT_ACTIVITIES,
  COMPLAINTS_DATA,
  BANKS_DATA,
  SERVICES_DATA,
} from '../data/dummyData';
import { BASE_URL, getAuthHeaders } from '../config/apiConfig';

// Helper function for API calls (uses real backend)
const fetchAPI = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        ...getAuthHeaders(),
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `API Error: ${response.status} ${response.statusText}`);
    }

    // Some endpoints return plain text, not JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    }
    return await response.text();
  } catch (error) {
    console.error('API Call Failed:', error);
    throw error;
  }
};

/**
 * DASHBOARD APIs
 */

/**
 * Fetch dashboard statistics/metrics
 * @returns {Promise<Object>} Dashboard stats with 4 main cards
 */
export const fetchDashboardStats = async () => {
  // TODO: Replace with actual API call
  // const response = await fetchAPI('/admin/dashboard/stats');
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(STATS_CARDS_DATA), 500);
  });
};

/**
 * BANKS APIs
 */

/**
 * Fetch list of all banks (dummy data)
 * @param {Object} filters - Filter options (status, search, etc)
 * @returns {Promise<Array>} List of banks
 */
export const fetchBanks = async (filters = {}) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(BANKS_DATA), 500);
  });
};

/**
 * Fetch single bank details (dummy data)
 * @param {number} bankId - Bank ID
 * @returns {Promise<Object>} Bank details
 */
export const fetchBankDetail = async (bankId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const bank = BANKS_DATA.find(b => b.id === bankId);
      resolve(bank);
    }, 500);
  });
};

/**
 * Fetch all onboarded (approved & active) banks from real API
 * GET /api/bank/onboarded
 * @returns {Promise<Array>} List of onboarded banks
 */
export const fetchOnboardedBanks = async () => {
  return await fetchAPI('/api/bank/onboarded');
};

/**
 * Fetch pending bank applications (real API)
 * GET /api/bank/pending
 * @returns {Promise<Array>} List of pending banks
 */
export const fetchPendingBanks = async () => {
  return await fetchAPI('/api/bank/pending');
};

/**
 * Fetch approved bank applications (real API)
 * GET /api/bank/approved
 * @returns {Promise<Array>} List of approved banks
 */
export const fetchApprovedBanks = async () => {
  return await fetchAPI('/api/bank/approved');
};

/**
 * Fetch rejected bank applications (real API)
 * GET /api/bank/rejected
 * @returns {Promise<Array>} List of rejected banks
 */
export const fetchRejectedBanks = async () => {
  return await fetchAPI('/api/bank/rejected');
};

/**
 * Fetch all bank services across all banks (real API)
 * GET /api/bank-services
 * @returns {Promise<Array>} List of all bank services
 */
export const fetchAllBankServices = async () => {
  return await fetchAPI('/api/bank-services');
};

/**
 * Fetch all services offered by a specific bank (real API)
 * GET /api/bank-services/bank/{bankId}
 * @param {number} bankId - Bank ID
 * @returns {Promise<Array>} List of bank services
 */
export const fetchBankServicesByBankId = async (bankId) => {
  return await fetchAPI(`/api/bank-services/bank/${bankId}`);
};

/**
 * Fetch pending KYC applications (real API)
 * GET /api/kyc/pending
 * @returns {Promise<Array>} List of pending KYC documents
 */
export const fetchPendingKyc = async () => {
  return await fetchAPI('/api/kyc/pending');
};

/**
 * Fetch approved KYC applications (real API)
 * GET /api/kyc/approved
 * @returns {Promise<Array>} List of approved KYC documents
 */
export const fetchApprovedKyc = async () => {
  return await fetchAPI('/api/kyc/approved');
};

/**
 * Fetch rejected KYC applications (real API)
 * GET /api/kyc/rejected
 * @returns {Promise<Array>} List of rejected KYC documents
 */
export const fetchRejectedKyc = async () => {
  return await fetchAPI('/api/kyc/rejected');
};

/**
 * Approve or reject a KYC application (real API)
 * PUT /api/kyc/{userId}
 * @param {number} userId - User ID whose KYC to update
 * @param {boolean} isApproved - true to approve, false to reject
 * @returns {Promise<string>} Success message
 */
export const updateKycStatus = async (userId, isApproved) => {
  return await fetchAPI(`/api/kyc/${userId}`, {
    method: 'PUT',
    body: JSON.stringify({ isApproved }),
  });
};

/**
 * Change admin password (real API)
 * PUT /api/admin/change-password
 * @param {string} currentPassword
 * @param {string} newPassword
 */
export const changeAdminPassword = async (currentPassword, newPassword) => {
  return await fetchAPI('/api/admin/change-password', {
    method: 'PUT',
    body: JSON.stringify({ currentPassword, newPassword }),
  });
};

/**
 * Fetch all service categories (real API)
 * GET /api/service-categories
 */
export const fetchServiceCategories = async () => {
  return await fetchAPI('/api/service-categories');
};

/**
 * Create a new service category (real API)
 * POST /api/service-categories
 * @param {string} name - Category name
 */
export const createServiceCategory = async (name) => {
  return await fetchAPI('/api/service-categories', {
    method: 'POST',
    body: JSON.stringify({ name }),
  });
};

/**
 * Fetch all service types (real API)
 * GET /api/service-types
 */
export const fetchServiceTypes = async () => {
  return await fetchAPI('/api/service-types');
};

/**
 * Fetch service types by category (real API)
 * GET /api/service-types/by-category/{categoryId}
 */
export const fetchServiceTypesByCategory = async (categoryId) => {
  return await fetchAPI(`/api/service-types/by-category/${categoryId}`);
};

/**
 * Create a new service type (real API)
 * POST /api/service-types
 * @param {number} categoryId - Parent category ID
 * @param {string} name - Type name
 */
export const createServiceType = async (categoryId, name) => {
  return await fetchAPI('/api/service-types', {
    method: 'POST',
    body: JSON.stringify({ categoryId, name }),
  });
};

/**
 * Approve a bank registration (real API)
 * PUT /api/bank/approve/{id}
 * @param {number} bankId - Bank ID to approve
 * @returns {Promise<string>} Success message
 */
export const approveBank = async (bankId) => {
  return await fetchAPI(`/api/bank/approve/${bankId}`, {
    method: 'PUT',
  });
};

/**
 * Reject a bank registration (real API)
 * PUT /api/bank/reject/{id}
 * @param {number} bankId - Bank ID to reject
 * @returns {Promise<string>} Success message
 */
export const rejectBank = async (bankId) => {
  return await fetchAPI(`/api/bank/reject/${bankId}`, {
    method: 'PUT',
  });
};

/**
 * SERVICES APIs
 */

/**
 * Fetch list of all services
 * @param {Object} filters - Filter options
 * @returns {Promise<Array>} List of services
 */
export const fetchServices = async (filters = {}) => {
  // TODO: Replace with actual API call
  // const params = new URLSearchParams(filters);
  // const response = await fetchAPI(`/admin/services?${params}`);
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(SERVICES_DATA), 500);
  });
};

/**
 * USERS APIs
 */

/**
 * Fetch all users from real API
 * GET /api/auth/users (Admin only)
 * @returns {Promise<Array>} List of users
 */
export const fetchUsers = async () => {
  return await fetchAPI('/api/auth/users');
};

/** GET /api/auth/user/{userId} -- get single user profile */
export const fetchUserById = async (userId) => {
  return await fetchAPI(`/api/auth/user/${userId}`);
};

/** GET /api/financial/user/{userId} -- get user financial profile */
export const fetchUserFinancial = async (userId) => {
  return await fetchAPI(`/api/financial/user/${userId}`);
};

/** GET /api/credit-score/user/{userId} -- get user credit score */
export const fetchUserCreditScore = async (userId) => {
  return await fetchAPI(`/api/credit-score/user/${userId}`);
};

/**
 * COMPLAINTS APIs
 */

/**
 * Fetch list of complaints
 * @param {Object} filters - Filter by status, severity, etc
 * @returns {Promise<Array>} List of complaints
 */
export const fetchComplaints = async (filters = {}) => {
  // TODO: Replace with actual API call
  // const params = new URLSearchParams(filters);
  // const response = await fetchAPI(`/admin/complaints?${params}`);
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(COMPLAINTS_DATA), 500);
  });
};

/**
 * Update complaint status
 * @param {string} complaintId - Complaint ID
 * @param {string} newStatus - New status (open, in_progress, resolved)
 * @param {string} [resolution] - Resolution message (optional)
 * @returns {Promise<Object>} Updated complaint
 */
export const updateComplaintStatus = async (complaintId, newStatus, resolution = '') => {
  // TODO: Replace with actual API call
  // const response = await fetchAPI(`/admin/complaints/${complaintId}/status`, {
  //   method: 'PATCH',
  //   body: JSON.stringify({ status: newStatus, resolution })
  // });
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const complaint = COMPLAINTS_DATA.find(c => c.id === complaintId);
      if (complaint) {
        complaint.status = newStatus;
        if (newStatus === 'resolved') {
          complaint.resolvedDate = new Date().toISOString().split('T')[0];
        }
      }
      resolve(complaint);
    }, 500);
  });
};

/**
 * ANALYTICS APIs
 */

/**
 * Fetch platform growth analytics
 * @param {string} period - Time period (week, month, year)
 * @returns {Promise<Array>} Growth data
 */
export const fetchGrowthAnalytics = async (period = 'month') => {
  // TODO: Replace with actual API call
  // const response = await fetchAPI(`/admin/analytics/growth?period=${period}`);
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(USER_GROWTH_DATA), 500);
  });
};

/**
 * Fetch CIBIL score distribution
 * @returns {Promise<Array>} CIBIL distribution data
 */
export const fetchCibilDistribution = async () => {
  // TODO: Replace with actual API call
  // const response = await fetchAPI('/admin/analytics/cibil-distribution');
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(CIBIL_DISTRIBUTION), 500);
  });
};

/**
 * Fetch bank adoption rates
 * @returns {Promise<Array>} Adoption data
 */
export const fetchAdoptionRates = async () => {
  // TODO: Replace with actual API call
  // const response = await fetchAPI('/admin/analytics/adoption');
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(BANK_ADOPTION), 500);
  });
};

/**
 * Fetch ecosystem mix (service distribution)
 * @returns {Promise<Array>} Ecosystem data
 */
export const fetchEcosystemMix = async () => {
  // TODO: Replace with actual API call
  // const response = await fetchAPI('/admin/analytics/ecosystem');
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(ECOSYSTEM_DATA), 500);
  });
};

/**
 * ACTIVITIES APIs
 */

/**
 * Fetch recent platform activities
 * @param {number} limit - Max number of activities
 * @returns {Promise<Array>} Recent activities
 */
export const fetchRecentActivities = async (limit = 10) => {
  // TODO: Replace with actual API call
  // const response = await fetchAPI(`/admin/activities?limit=${limit}`);
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(RECENT_ACTIVITIES.slice(0, limit)), 500);
  });
};

/**
 * BULK APIs - Fetch all dashboard data
 */

/**
 * Fetch all dashboard data (optimized for initial load)
 * @returns {Promise<Object>} Complete dashboard data
 */
export const fetchDashboardData = async () => {
  // Option 1: Individual API calls (good for caching)
  // const [stats, banks, services, complaints, growth, adoption, cibil, ecosystem, activities] = 
  //   await Promise.all([
  //     fetchDashboardStats(),
  //     fetchBanks(),
  //     fetchServices(),
  //     fetchComplaints(),
  //     fetchGrowthAnalytics(),
  //     fetchAdoptionRates(),
  //     fetchCibilDistribution(),
  //     fetchEcosystemMix(),
  //     fetchRecentActivities()
  //   ]);
  
  // Option 2: Single API call (good for performance)
  // const response = await fetchAPI('/admin/dashboard/full');
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        stats: STATS_CARDS_DATA,
        banks: BANKS_DATA,
        services: SERVICES_DATA,
        complaints: COMPLAINTS_DATA,
        growth: USER_GROWTH_DATA,
        adoption: BANK_ADOPTION,
        cibil: CIBIL_DISTRIBUTION,
        ecosystem: ECOSYSTEM_DATA,
        activities: RECENT_ACTIVITIES,
      });
    }, 1000);
  });
};

/**
 * Error Handling Helper
 */
export const handleApiError = (error) => {
  if (error.response?.status === 401) {
    // Handle unauthorized - redirect to login
    console.error('Unauthorized access');
  } else if (error.response?.status === 403) {
    // Handle forbidden
    console.error('Access forbidden');
  } else if (error.response?.status >= 500) {
    // Handle server error
    console.error('Server error occurred');
  } else {
    // Handle other errors
    console.error('API error:', error.message);
  }
};

/**
 * Fetch all complaints (Admin read-only)
 * GET /api/complaints/all
 */
export const fetchAllComplaints = async () => {
  return await fetchAPI('/api/complaints/all');
};

export default {
  // Dashboard
  fetchDashboardStats,
  fetchDashboardData,
  
  // Banks
  fetchBanks,
  fetchBankDetail,
  fetchOnboardedBanks,
  fetchPendingBanks,
  fetchApprovedBanks,
  fetchRejectedBanks,
  fetchPendingKyc,
  fetchApprovedKyc,
  fetchRejectedKyc,
  updateKycStatus,
  fetchBankServicesByBankId,
  approveBank,
  rejectBank,
  
  // Services
  fetchServices,
  
  // Users
  fetchUsers,
  
  // Complaints
  fetchComplaints,
  updateComplaintStatus,
  
  // Analytics
  fetchGrowthAnalytics,
  fetchCibilDistribution,
  fetchAdoptionRates,
  fetchEcosystemMix,
  
  // Activities
  fetchRecentActivities,
  
  // Utilities
  handleApiError,
};
