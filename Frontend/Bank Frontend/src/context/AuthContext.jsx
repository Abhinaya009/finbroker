import { createContext, useContext, useCallback, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const ROLE_OPTIONS = ['ADMIN', 'BANK', 'SUPPORT'];

// Session timeout in milliseconds (30 minutes)
const SESSION_TIMEOUT = 30 * 60 * 1000;

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => window.localStorage.getItem('finbroker-token'));
  const [bankData, setBankData] = useState(() => {
    const saved = window.localStorage.getItem('finbroker-bank');
    return saved ? JSON.parse(saved) : null;
  });
  const [role, setRole] = useState(() => window.localStorage.getItem('finbroker-role') || null);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState(null);

  // Bank verification statuses: REGISTERED_PENDING_VERIFICATION, VERIFIED, REJECTED, SUSPENDED
  const [bankStatus, setBankStatus] = useState(() => {
    return window.localStorage.getItem('finbroker-bank-status') || null;
  });

  // Session timeout handler
  useEffect(() => {
    if (!token) {
      if (sessionTimeout) clearTimeout(sessionTimeout);
      return;
    }

    const timeout = setTimeout(() => {
      logout();
    }, SESSION_TIMEOUT);

    setSessionTimeout(timeout);

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [token]);

  const login = useCallback((bankCredentials) => {
    setIsLoading(true);
    try {
      // Simulate API call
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
      // Simulate API call for registration
      const bankInfo = {
        id: `bank-${Date.now()}`,
        email: registrationData.email,
        bankName: registrationData.bankName,
        logo: registrationData.logo,
        gstNumber: registrationData.gstNumber,
        licenseId: registrationData.licenseId,
        registeredAt: new Date().toISOString(),
      };

      // Store temporarily for verification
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
    window.localStorage.removeItem('finbroker-token');
    window.localStorage.removeItem('finbroker-role');
    window.localStorage.removeItem('finbroker-bank');
    window.localStorage.removeItem('finbroker-bank-status');

    setToken(null);
    setRole(null);
    setBankData(null);
    setBankStatus(null);

    if (sessionTimeout) clearTimeout(sessionTimeout);
  }, [sessionTimeout]);

  const resendVerificationOTP = useCallback((email) => {
    setIsLoading(true);
    try {
      // Simulate OTP send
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
      // Mock OTP verification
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
