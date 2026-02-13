/**
 * Authentication Service
 * Handles login, logout, and profile-related API calls
 */

const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000/api';

// Authentication endpoints
export const authService = {
  /**
   * Login with admin credentials
   * @param {string} adminId - The admin user ID
   * @param {string} password - The admin password
   * @returns {Promise} Response with auth token
   */
  login: async (adminId, password) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ adminId, password }),
      });

      if (!response.ok) {
        throw new Error(`Login failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Login API error:', error);
      throw error;
    }
  },

  /**
   * Logout current user
   * @returns {Promise} Logout response
   */
  logout: async () => {
    try {
      const authToken = localStorage.getItem('authToken');
      const response = await fetch(`${BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Logout failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Logout API error:', error);
      // Still clear local storage even if API call fails
      throw error;
    }
  },

  /**
   * Get current admin profile
   * @returns {Promise} Profile data
   */
  getProfile: async () => {
    try {
      const authToken = localStorage.getItem('authToken');
      const response = await fetch(`${BASE_URL}/auth/profile`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch profile: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Get profile API error:', error);
      throw error;
    }
  },

  /**
   * Change admin password
   * @param {string} currentPassword - Current password
   * @param {string} newPassword - New password to set
   * @returns {Promise} Response confirming password change
   */
  changePassword: async (currentPassword, newPassword) => {
    try {
      const authToken = localStorage.getItem('authToken');
      const response = await fetch(`${BASE_URL}/auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      if (!response.ok) {
        throw new Error(`Failed to change password: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Change password API error:', error);
      throw error;
    }
  },

  /**
   * Validate current password
   * @param {string} password - Password to validate
   * @returns {Promise} Validation result
   */
  validatePassword: async (password) => {
    try {
      const authToken = localStorage.getItem('authToken');
      const response = await fetch(`${BASE_URL}/auth/validate-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        throw new Error(`Failed to validate password: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Validate password API error:', error);
      throw error;
    }
  },
};

export default authService;
