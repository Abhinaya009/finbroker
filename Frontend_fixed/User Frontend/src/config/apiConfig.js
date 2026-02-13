/**
 * API Configuration for User Frontend
 * Token is stored in localStorage by AuthContext on login.
 */

export const BASE_URL = 'https://chris-atonable-lindy.ngrok-free.dev';

export const getAuthToken = () => {
  return localStorage.getItem('authToken') || '';
};

export const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getAuthToken()}`,
  'ngrok-skip-browser-warning': 'true',
});

export default { BASE_URL, getAuthToken, getAuthHeaders };
