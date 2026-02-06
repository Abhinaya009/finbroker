/**
 * Auth API Service
 * Handles all authentication-related API calls
 * Replace mock calls with real API endpoints in production
 */

import { mockAuthService } from '../data/authDummyData';

// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
const API_TIMEOUT = 10000; // 10 seconds

/**
 * Generic API call handler with error handling
 */
const apiCall = async (endpoint, options = {}) => {
  const { method = 'GET', body, headers: customHeaders = {}, useMock = true } = options;

  // Use mock service in development
  if (useMock) {
    return mockAuthService;
  }

  try {
    const url = `${API_BASE_URL}${endpoint}`;

    const headers = {
      'Content-Type': 'application/json',
      ...customHeaders,
    };

    const token = localStorage.getItem('finbroker-token');
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), API_TIMEOUT);

    const response = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    clearTimeout(timeout);

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || { message: 'An error occurred' },
      };
    }

    return { success: true, data };
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);

    if (error.name === 'AbortError') {
      return {
        success: false,
        error: {
          code: 'TIMEOUT',
          message: 'Request timed out. Please try again.',
        },
      };
    }

    return {
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message: error.message || 'Network error. Please check your connection.',
      },
    };
  }
};

/**
 * Authentication Service Endpoints
 */
export const authAPI = {
  /**
   * Bank Registration
   * POST /auth/banks/register
   */
  registerBank: async (registrationData) => {
    // Use mock in development
    return mockAuthService.register(registrationData);

    // Production endpoint:
    // return apiCall('/auth/banks/register', {
    //   method: 'POST',
    //   body: registrationData,
    // });
  },

  /**
   * Bank Login
   * POST /auth/banks/login
   */
  loginBank: async (email, password) => {
    // Use mock in development
    return mockAuthService.login(email, password);

    // Production endpoint:
    // return apiCall('/auth/banks/login', {
    //   method: 'POST',
    //   body: { email, password },
    // });
  },

  /**
   * Verify Email with OTP
   * POST /auth/verify-otp
   */
  verifyOTP: async (email, otp) => {
    // Use mock in development
    return mockAuthService.verifyOTP(email, otp);

    // Production endpoint:
    // return apiCall('/auth/verify-otp', {
    //   method: 'POST',
    //   body: { email, otp },
    // });
  },

  /**
   * Send OTP to Email
   * POST /auth/send-otp
   */
  sendOTP: async (email) => {
    // Use mock in development
    return mockAuthService.sendOTP(email);

    // Production endpoint:
    // return apiCall('/auth/send-otp', {
    //   method: 'POST',
    //   body: { email },
    // });
  },

  /**
   * Request Password Reset
   * POST /auth/forgot-password
   */
  forgotPassword: async (email) => {
    // Use mock in development
    return mockAuthService.forgotPassword(email);

    // Production endpoint:
    // return apiCall('/auth/forgot-password', {
    //   method: 'POST',
    //   body: { email },
    // });
  },

  /**
   * Reset Password
   * POST /auth/reset-password
   */
  resetPassword: async (token, newPassword) => {
    // Use mock in development
    return mockAuthService.resetPassword(token, newPassword);

    // Production endpoint:
    // return apiCall('/auth/reset-password', {
    //   method: 'POST',
    //   body: { token, newPassword },
    // });
  },

  /**
   * Refresh Token
   * POST /auth/refresh-token
   */
  refreshToken: async () => {
    return apiCall('/auth/refresh-token', {
      method: 'POST',
    });
  },

  /**
   * Logout
   * POST /auth/logout
   */
  logout: async () => {
    return apiCall('/auth/logout', {
      method: 'POST',
    });
  },

  /**
   * Get Current User
   * GET /auth/me
   */
  getCurrentUser: async () => {
    return apiCall('/auth/me');
  },

  /**
   * Check Bank Email Availability
   * GET /auth/banks/check-email?email=xxx
   */
  checkEmailAvailability: async (email) => {
    return apiCall(`/auth/banks/check-email?email=${encodeURIComponent(email)}`);
  },

  /**
   * Check Bank Name Availability
   * GET /auth/banks/check-name?name=xxx
   */
  checkBankNameAvailability: async (bankName) => {
    return apiCall(`/auth/banks/check-name?name=${encodeURIComponent(bankName)}`);
  },

  /**
   * Resend Verification Email
   * POST /auth/resend-verification
   */
  resendVerificationEmail: async (email) => {
    return apiCall('/auth/resend-verification', {
      method: 'POST',
      body: { email },
    });
  },

  /**
   * Enable MFA
   * POST /auth/mfa/enable
   */
  enableMFA: async () => {
    return apiCall('/auth/mfa/enable', {
      method: 'POST',
    });
  },

  /**
   * Verify MFA
   * POST /auth/mfa/verify
   */
  verifyMFA: async (code) => {
    return apiCall('/auth/mfa/verify', {
      method: 'POST',
      body: { code },
    });
  },
};

/**
 * Utility: Check if token is expired
 */
export const isTokenExpired = () => {
  const token = localStorage.getItem('finbroker-token');
  if (!token) return true;

  try {
    // Decode JWT (basic parsing, not verification)
    const parts = token.split('.');
    if (parts.length !== 3) return true;

    const payload = JSON.parse(atob(parts[1]));
    const currentTime = Math.floor(Date.now() / 1000);

    return payload.exp < currentTime;
  } catch (error) {
    console.error('Error parsing token:', error);
    return true;
  }
};

/**
 * Utility: Get token from storage
 */
export const getToken = () => {
  return localStorage.getItem('finbroker-token');
};

/**
 * Utility: Set token in storage
 */
export const setToken = (token) => {
  if (token) {
    localStorage.setItem('finbroker-token', token);
  } else {
    localStorage.removeItem('finbroker-token');
  }
};

/**
 * Utility: Clear auth data
 */
export const clearAuthData = () => {
  localStorage.removeItem('finbroker-token');
  localStorage.removeItem('finbroker-role');
  localStorage.removeItem('finbroker-bank');
  localStorage.removeItem('finbroker-bank-status');
  localStorage.removeItem('finbroker-saved-email');
};

export default authAPI;
