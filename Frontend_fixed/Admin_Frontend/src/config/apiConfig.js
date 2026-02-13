/**
 * API Configuration
 * Uses token from localStorage (set by login page).
 * Falls back to hardcoded token if not logged in yet.
 */

// Base URL for the backend (ngrok tunnel to ApiGateway on port 5000)
export const BASE_URL = 'https://chris-atonable-lindy.ngrok-free.dev';

// Fallback token (used if localStorage doesn't have one)
const FALLBACK_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjIiLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9lbWFpbGFkZHJlc3MiOiJzdWJoQGVtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFkbWluIiwiZXhwIjoxNzcwODUxNjM4LCJpc3MiOiJVc2VyU2VydmljZSIsImF1ZCI6IkZpbkJyb2tlclVzZXJzIn0.lRcpgL8eTgk7z8k_WvD1ZtLkDLMuNnWrbBTbdGaKn-g';

/**
 * Returns the current auth token.
 * Prefers the token from localStorage (set on login), falls back to hardcoded.
 */
export const getAuthToken = () => {
  return localStorage.getItem('authToken') || FALLBACK_TOKEN;
};

/**
 * Returns default headers for API calls.
 */
export const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getAuthToken()}`,
  'ngrok-skip-browser-warning': 'true',
});

export default {
  BASE_URL,
  getAuthToken,
  getAuthHeaders,
};
