/**
 * Custom hooks for authentication
 * Provides convenient access to auth functionality throughout the app
 */

import { useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/authService';

/**
 * useLogin - Handle bank login
 * @returns {Object} Login function and state
 */
export const useLogin = () => {
  const { login } = useAuth();

  const handleLogin = useCallback(
    async (email, password) => {
      try {
        const response = await authAPI.loginBank(email, password);

        if (!response.success) {
          return { success: false, error: response.error };
        }

        // Update auth context
        login(response.data.bank);

        return { success: true, data: response.data };
      } catch (error) {
        console.error('Login error:', error);
        return {
          success: false,
          error: {
            message: 'An unexpected error occurred',
          },
        };
      }
    },
    [login],
  );

  return { login: handleLogin };
};

/**
 * useRegister - Handle bank registration
 * @returns {Object} Register function
 */
export const useRegister = () => {
  const { register } = useAuth();

  const handleRegister = useCallback(
    async (registrationData) => {
      try {
        const response = await authAPI.registerBank(registrationData);

        if (!response.success) {
          return { success: false, error: response.error };
        }

        // Store registration info in context
        register(registrationData);

        return { success: true, data: response.data };
      } catch (error) {
        console.error('Registration error:', error);
        return {
          success: false,
          error: {
            message: 'An unexpected error occurred',
          },
        };
      }
    },
    [register],
  );

  return { register: handleRegister };
};

/**
 * useEmailVerification - Handle email verification
 * @returns {Object} Verification functions
 */
export const useEmailVerification = () => {
  const { verifyOTP, resendVerificationOTP } = useAuth();

  const handleVerify = useCallback(
    async (email, otp) => {
      try {
        const response = await authAPI.verifyOTP(email, otp);

        if (!response.success) {
          return { success: false, error: response.error };
        }

        // Update auth context
        const verifyResult = verifyOTP(email, otp);

        return { success: true, data: response.data };
      } catch (error) {
        console.error('Verification error:', error);
        return {
          success: false,
          error: {
            message: 'An unexpected error occurred',
          },
        };
      }
    },
    [verifyOTP],
  );

  const handleResend = useCallback(
    async (email) => {
      try {
        const response = await authAPI.sendOTP(email);

        if (!response.success) {
          return { success: false, error: response.error };
        }

        // Call context function for side effects
        resendVerificationOTP(email);

        return { success: true, data: response.data };
      } catch (error) {
        console.error('Resend error:', error);
        return {
          success: false,
          error: {
            message: 'Failed to resend OTP',
          },
        };
      }
    },
    [resendVerificationOTP],
  );

  return { verify: handleVerify, resend: handleResend };
};

/**
 * useForgotPassword - Handle password reset
 * @returns {Object} Password reset functions
 */
export const useForgotPassword = () => {
  const handleRequest = useCallback(async (email) => {
    try {
      const response = await authAPI.forgotPassword(email);

      if (!response.success) {
        return { success: false, error: response.error };
      }

      return { success: true, data: response.data };
    } catch (error) {
      console.error('Forgot password error:', error);
      return {
        success: false,
        error: {
          message: 'An unexpected error occurred',
        },
      };
    }
  }, []);

  const handleReset = useCallback(async (token, newPassword) => {
    try {
      const response = await authAPI.resetPassword(token, newPassword);

      if (!response.success) {
        return { success: false, error: response.error };
      }

      return { success: true, data: response.data };
    } catch (error) {
      console.error('Reset password error:', error);
      return {
        success: false,
        error: {
          message: 'An unexpected error occurred',
        },
      };
    }
  }, []);

  return { request: handleRequest, reset: handleReset };
};

/**
 * useAuthStatus - Get current auth status
 * @returns {Object} Auth status information
 */
export const useAuthStatus = () => {
  const { isAuthenticated, isVerified, isSuspended, isPendingVerification, role, bankData } =
    useAuth();

  return {
    isAuthenticated,
    isVerified,
    isSuspended,
    isPendingVerification,
    role,
    bankData,
    isReady: isAuthenticated || !isAuthenticated, // Always ready after initial check
  };
};

/**
 * useLogout - Handle logout
 * @returns {Function} Logout function
 */
export const useLogout = () => {
  const { logout } = useAuth();

  const handleLogout = useCallback(async () => {
    try {
      // Call logout API
      await authAPI.logout();
    } catch (error) {
      console.error('Logout API error:', error);
      // Continue with local logout even if API fails
    } finally {
      // Always perform local logout
      logout();
    }
  }, [logout]);

  return handleLogout;
};

export default {
  useLogin,
  useRegister,
  useEmailVerification,
  useForgotPassword,
  useAuthStatus,
  useLogout,
};
