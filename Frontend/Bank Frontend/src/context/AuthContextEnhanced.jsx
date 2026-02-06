/**
 * Enhanced AuthContext with Enterprise Session Management
 * Integrates SessionManager for inactivity-based timeout
 */

import { createContext, useContext, useCallback, useState, useEffect, useRef } from 'react';
import SessionManager from '../utils/sessionManager';

const AuthContext = createContext(null);

const ROLE_OPTIONS = ['ADMIN', 'BANK', 'SUPPORT'];

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => window.localStorage.getItem('finbroker-token'));
  const [bankData, setBankData] = useState(() => {
    const saved = window.localStorage.getItem('finbroker-bank');
    return saved ? JSON.parse(saved) : null;
  });
  const [role, setRole] = useState(() => window.localStorage.getItem('finbroker-role') || null);
  const [isLoading, setIsLoading] = useState(false);
  const [bankStatus, setBankStatus] = useState(() => {
    return window.localStorage.getItem('finbroker-bank-status') || null;
  });

  // Session management state
  const [showSessionWarning, setShowSessionWarning] = useState(false);
  const [warningCountdown, setWarningCountdown] = useState(0);
  const sessionManagerRef = useRef(null);

  // Initialize session manager when user logs in
  useEffect(() => {
    if (!token) {
      // Cleanup session manager if exists
      if (sessionManagerRef.current) {
        sessionManagerRef.current.cleanup();
        sessionManagerRef.current = null;
      }
      return;
    }

    // Create session manager instance
    const handleSessionTimeout = (reason) => {
      console.log('Session timeout:', reason);
      setShowSessionWarning(false);
      logout();
    };

    const handleSessionWarning = (remainingSeconds) => {
      console.log('Session warning:', remainingSeconds, 'seconds remaining');
      setWarningCountdown(remainingSeconds);
      setShowSessionWarning(true);
    };

    sessionManagerRef.current = new SessionManager(handleSessionTimeout, handleSessionWarning);

    return () => {
      if (sessionManagerRef.current) {
        sessionManagerRef.current.cleanup();
      }
    };
  }, [token]);

  const login = useCallback((bankCredentials) => {
    setIsLoading(true);
    try {
      const mockToken = `jwt-token-${Date.now()}`;
      const bankInfo = {
        id: bankCredentials.bankId || 'bank-001',
        email: bankCredentials.email,
        bankName: bankCredentials.bankName,
        logo: bankCredentials.logo,
        registeredAt: bankCredentials.registeredAt,
      };

      window.localStorage.setItem('finbroker-token', mockToken);
      window.localStorage.setItem('finbroker-role', 'BANK');
      window.localStorage.setItem('finbroker-bank', JSON.stringify(bankInfo));
      window.localStorage.setItem('finbroker-bank-status', bankCredentials.status || 'VERIFIED');

      setToken(mockToken);
      setRole('BANK');
      setBankData(bankInfo);
      setBankStatus(bankCredentials.status || 'VERIFIED');

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback((registrationData) => {
    setIsLoading(true);
    try {
      const bankInfo = {
        id: `bank-${Date.now()}`,
        email: registrationData.email,
        bankName: registrationData.bankName,
        logo: registrationData.logo,
        gstNumber: registrationData.gstNumber,
        licenseId: registrationData.licenseId,
        registeredAt: new Date().toISOString(),
      };

      window.localStorage.setItem('finbroker-bank', JSON.stringify(bankInfo));
      window.localStorage.setItem('finbroker-bank-status', 'REGISTERED_PENDING_VERIFICATION');

      setBankData(bankInfo);
      setBankStatus('REGISTERED_PENDING_VERIFICATION');

      return { success: true, bankInfo };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    // Cleanup session manager
    if (sessionManagerRef.current) {
      sessionManagerRef.current.cleanup();
      sessionManagerRef.current = null;
    }

    // Clear storage
    window.localStorage.removeItem('finbroker-token');
    window.localStorage.removeItem('finbroker-role');
    window.localStorage.removeItem('finbroker-bank');
    window.localStorage.removeItem('finbroker-bank-status');

    // Clear state
    setToken(null);
    setRole(null);
    setBankData(null);
    setBankStatus(null);
    setShowSessionWarning(false);
  }, []);

  const extendSession = useCallback(() => {
    if (sessionManagerRef.current) {
      sessionManagerRef.current.extendSession();
      setShowSessionWarning(false);
    }
  }, []);

  const resendVerificationOTP = useCallback((email) => {
    setIsLoading(true);
    try {
      console.log(`OTP sent to ${email}`);
      return { success: true, message: 'OTP sent successfully' };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyOTP = useCallback((email, otp) => {
    setIsLoading(true);
    try {
      if (otp === '123456') {
        setBankStatus('VERIFIED');
        window.localStorage.setItem('finbroker-bank-status', 'VERIFIED');
        return { success: true };
      }
      return { success: false, error: 'Invalid OTP' };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const isAuthenticated = !!token && role === 'BANK';
  const isVerified = bankStatus === 'VERIFIED';
  const isSuspended = bankStatus === 'SUSPENDED';
  const isPendingVerification = bankStatus === 'REGISTERED_PENDING_VERIFICATION';

  const value = {
    // Auth state
    token,
    role,
    isAuthenticated,
    isLoading,

    // Bank data
    bankData,
    bankStatus,
    isVerified,
    isSuspended,
    isPendingVerification,

    // Session management
    showSessionWarning,
    warningCountdown,
    extendSession,

    // Auth methods
    login,
    register,
    logout,
    resendVerificationOTP,
    verifyOTP,

    // User info for display
    user: {
      id: bankData?.id || null,
      name: bankData?.bankName || null,
      email: bankData?.email || null,
      role,
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
