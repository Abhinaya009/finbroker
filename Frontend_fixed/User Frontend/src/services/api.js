/**
 * API Service Layer for User Frontend
 * All real backend API calls go through here.
 */

import { BASE_URL, getAuthHeaders } from '../config/apiConfig';

// ========================
// Helper
// ========================
const fetchAPI = async (endpoint, options = {}) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { ...getAuthHeaders(), ...options.headers },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `API Error: ${response.status}`);
  }

  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return await response.json();
  }
  return await response.text();
};

// ========================
// Auth (public -- no token needed)
// ========================

/**
 * POST /api/auth/login
 * @returns {{ message: string, token: string }}
 */
export const loginUser = async (email, password) => {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || 'Invalid credentials');
  }
  return await res.json();
};

/**
 * POST /api/auth/register
 * Backend expects passwordHash field with plain password (it hashes server-side).
 * @returns {{ message: string, token: string }}
 */
export const registerUser = async ({ fullName, email, phoneNumber, password, gender }) => {
  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' },
    body: JSON.stringify({ fullName, email, phoneNumber, passwordHash: password, gender }),
  });
  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || 'Registration failed');
  }
  return await res.json();
};

// ========================
// Profile
// ========================

/** PUT /api/auth/change-password */
export const changeUserPassword = async (currentPassword, newPassword) => {
  return await fetchAPI('/api/auth/change-password', {
    method: 'PUT',
    body: JSON.stringify({ currentPassword, newPassword }),
  });
};

/** PUT /api/auth/update-profile */
export const updateProfile = async (userData) => {
  return await fetchAPI('/api/auth/update-profile', {
    method: 'PUT',
    body: JSON.stringify(userData),
  });
};

// ========================
// Financial Profile
// ========================

/** GET /api/financial */
export const getFinancialProfile = async () => {
  return await fetchAPI('/api/financial');
};

/** POST /api/financial */
export const createFinancialProfile = async (data) => {
  return await fetchAPI('/api/financial', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

/** PUT /api/financial */
export const updateFinancialProfile = async (data) => {
  return await fetchAPI('/api/financial', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

// ========================
// KYC
// ========================

/** GET /api/kyc */
export const getKycStatus = async () => {
  return await fetchAPI('/api/kyc');
};

/** POST /api/kyc */
export const submitKyc = async (data) => {
  return await fetchAPI('/api/kyc', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

// ========================
// Credit Score
// ========================

/** GET /api/credit-score */
export const getCreditScore = async () => {
  return await fetchAPI('/api/credit-score');
};

// ========================
// Service Catalog (Marketplace)
// ========================

/** GET /api/service-categories */
export const getServiceCategories = async () => {
  return await fetchAPI('/api/service-categories');
};

/** GET /api/service-types/by-category/{categoryId} */
export const getServiceTypesByCategory = async (categoryId) => {
  return await fetchAPI(`/api/service-types/by-category/${categoryId}`);
};

/** GET /api/bank-services */
export const getAllBankServices = async () => {
  return await fetchAPI('/api/bank-services');
};

// ========================
// Service Applications
// ========================

/** POST /api/service-applications/apply/{bankServiceId} */
export const applyForService = async (bankServiceId) => {
  return await fetchAPI(`/api/service-applications/apply/${bankServiceId}`, {
    method: 'POST',
  });
};

/** GET /api/service-applications/my */
export const getMyApplications = async () => {
  return await fetchAPI('/api/service-applications/my');
};

// ========================
// Complaints
// ========================

/** POST /api/complaints */
export const raiseComplaint = async (data) => {
  return await fetchAPI('/api/complaints', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

/** GET /api/complaints/my */
export const getMyComplaints = async () => {
  return await fetchAPI('/api/complaints/my');
};

export default {
  loginUser,
  registerUser,
  updateProfile,
  getFinancialProfile,
  createFinancialProfile,
  updateFinancialProfile,
  getKycStatus,
  submitKyc,
  getCreditScore,
  getServiceCategories,
  getServiceTypesByCategory,
  getAllBankServices,
  applyForService,
  getMyApplications,
};
