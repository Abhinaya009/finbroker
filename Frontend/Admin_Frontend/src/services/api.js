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

// TODO: Replace with actual backend URL
const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000/api';

// Helper function for API calls
const fetchAPI = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        // Add authorization header here
        // 'Authorization': `Bearer ${token}`,
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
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
 * Fetch list of all banks
 * @param {Object} filters - Filter options (status, search, etc)
 * @returns {Promise<Array>} List of banks
 */
export const fetchBanks = async (filters = {}) => {
  // TODO: Replace with actual API call
  // const params = new URLSearchParams(filters);
  // const response = await fetchAPI(`/admin/banks?${params}`);
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(BANKS_DATA), 500);
  });
};

/**
 * Fetch single bank details
 * @param {number} bankId - Bank ID
 * @returns {Promise<Object>} Bank details
 */
export const fetchBankDetail = async (bankId) => {
  // TODO: Replace with actual API call
  // const response = await fetchAPI(`/admin/banks/${bankId}`);
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const bank = BANKS_DATA.find(b => b.id === bankId);
      resolve(bank);
    }, 500);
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
 * Fetch list of users (paginated)
 * @param {Object} options - Pagination & filter options
 * @returns {Promise<Array>} List of users
 */
export const fetchUsers = async (options = { page: 1, limit: 10 }) => {
  // TODO: Replace with actual API call
  // const response = await fetchAPI(`/admin/users`, { 
  //   method: 'GET',
  //   params: options 
  // });
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve([]), 500);
  });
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

export default {
  // Dashboard
  fetchDashboardStats,
  fetchDashboardData,
  
  // Banks
  fetchBanks,
  fetchBankDetail,
  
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
