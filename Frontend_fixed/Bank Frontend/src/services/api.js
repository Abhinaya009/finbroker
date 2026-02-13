/**
 * API Service Layer for Bank Frontend
 */

import { BASE_URL, getAuthHeaders } from '../config/apiConfig';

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
// Auth (public)
// ========================

/** POST /api/bank/login */
export const bankLogin = async (email, password) => {
  const res = await fetch(`${BASE_URL}/api/bank/login`, {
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

/** POST /api/bank/register */
export const bankRegister = async ({ name, licenseNumber, contactEmail, password }) => {
  const res = await fetch(`${BASE_URL}/api/bank/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' },
    body: JSON.stringify({ name, licenseNumber, contactEmail, passwordHash: password }),
  });
  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || 'Registration failed');
  }
  return await res.text();
};

// ========================
// Bank Profile
// ========================

/** GET /api/bank/profile */
export const getBankProfile = async () => {
  return await fetchAPI('/api/bank/profile');
};

/** PUT /api/bank/change-password */
export const changeBankPassword = async (currentPassword, newPassword) => {
  return await fetchAPI('/api/bank/change-password', {
    method: 'PUT',
    body: JSON.stringify({ currentPassword, newPassword }),
  });
};

// ========================
// Bank Services
// ========================

/** GET /api/bank-services/my-services */
export const getMyServices = async () => {
  return await fetchAPI('/api/bank-services/my-services');
};

/** POST /api/bank-services */
export const createBankService = async (data) => {
  return await fetchAPI('/api/bank-services', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

/** PUT /api/bank-services/{id} */
export const updateBankService = async (id, data) => {
  return await fetchAPI(`/api/bank-services/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

/** DELETE /api/bank-services/{id} */
export const deleteBankService = async (id) => {
  return await fetchAPI(`/api/bank-services/${id}`, {
    method: 'DELETE',
  });
};

/** GET /api/bank-services (all marketplace) */
export const getAllBankServices = async () => {
  return await fetchAPI('/api/bank-services');
};

// ========================
// Service Catalog
// ========================

/** GET /api/service-categories */
export const getServiceCategories = async () => {
  return await fetchAPI('/api/service-categories');
};

/** GET /api/service-types */
export const getAllServiceTypes = async () => {
  return await fetchAPI('/api/service-types');
};

/** GET /api/service-types/by-category/{categoryId} */
export const getServiceTypesByCategory = async (categoryId) => {
  return await fetchAPI(`/api/service-types/by-category/${categoryId}`);
};

// ========================
// User Profile Lookup (for application review)
// ========================

/** GET /api/auth/user/{userId} */
export const getUserProfile = async (userId) => {
  return await fetchAPI(`/api/auth/user/${userId}`);
};

/** GET /api/financial/user/{userId} */
export const getUserFinancial = async (userId) => {
  return await fetchAPI(`/api/financial/user/${userId}`);
};

/** GET /api/kyc/user/{userId} */
export const getUserKyc = async (userId) => {
  return await fetchAPI(`/api/kyc/user/${userId}`);
};

/** GET /api/credit-score/user/{userId} */
export const getUserCreditScore = async (userId) => {
  return await fetchAPI(`/api/credit-score/user/${userId}`);
};

// ========================
// Applications
// ========================

/** GET /api/service-applications/bank */
export const getBankApplications = async () => {
  return await fetchAPI('/api/service-applications/bank');
};

/** PUT /api/service-applications/{applicationId}/status -- body is raw JSON string */
export const updateApplicationStatus = async (applicationId, status) => {
  return await fetchAPI(`/api/service-applications/${applicationId}/status`, {
    method: 'PUT',
    body: JSON.stringify(status), // raw string: "Approved" or "Rejected"
  });
};

// ========================
// Complaints
// ========================

/** GET /api/complaints/bank */
export const getBankComplaints = async () => {
  return await fetchAPI('/api/complaints/bank');
};

/** PUT /api/complaints/{id}/respond */
export const respondToComplaint = async (complaintId, response) => {
  return await fetchAPI(`/api/complaints/${complaintId}/respond`, {
    method: 'PUT',
    body: JSON.stringify({ response }),
  });
};

export default {
  bankLogin,
  bankRegister,
  getMyServices,
  createBankService,
  getAllBankServices,
  getServiceCategories,
  getAllServiceTypes,
  getServiceTypesByCategory,
  getBankApplications,
  updateApplicationStatus,
};
