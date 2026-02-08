/**
 * AuthContext - Global Authentication State Management
 * Handles user authentication, token management, and role-based access
 * 
 * ⚠️ TEMPORARY MOCK AUTHENTICATION
 * Uses frontend-based password hashing for demo only.
 * Will be replaced by backend API integration without UI changes.
 */

import React, { createContext, useState, useCallback, useEffect, useRef } from 'react';
import { authenticateMockUser, registerMockUser } from '../../utils/helpers';

export const AuthContext = createContext(null);

// Session durations
// Remember Me: 2 days
// Standard: short-lived session (2 hours) + cleared on browser close
const REMEMBER_ME_DURATION_MS = 2 * 24 * 60 * 60 * 1000;
const SHORT_SESSION_DURATION_MS = 2 * 60 * 60 * 1000;

// Idle timeouts (auto-logout on inactivity)
const IDLE_TIMEOUT_MS_SHORT = 30 * 60 * 1000;
const IDLE_TIMEOUT_MS_REMEMBER = 2 * 60 * 60 * 1000;
const SESSION_CHECK_INTERVAL_MS = 30 * 1000;

const clearStoredSession = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
  localStorage.removeItem('authTokenExpiresAt');
  localStorage.removeItem('authRememberMe');

  sessionStorage.removeItem('authToken');
  sessionStorage.removeItem('currentUser');
  sessionStorage.removeItem('authTokenExpiresAt');
  sessionStorage.removeItem('authRememberMe');
};

const readStoredSession = () => {
  const storages = [sessionStorage, localStorage];

  for (const storage of storages) {
    const storedToken = storage.getItem('authToken');
    const storedUser = storage.getItem('currentUser');
    const storedExpiresAt = storage.getItem('authTokenExpiresAt');
    const storedRemember = storage.getItem('authRememberMe');

    if (storedToken && storedUser && storedExpiresAt) {
      return {
        token: storedToken,
        user: JSON.parse(storedUser),
        expiresAt: Number(storedExpiresAt),
        rememberMe: storedRemember === 'true',
      };
    }
  }

  return null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sessionMeta, setSessionMeta] = useState(null);
  const lastActivityRef = useRef(Date.now());

  // Initialize auth state from storage
  useEffect(() => {
    const session = readStoredSession();

    if (session && session.expiresAt > Date.now()) {
      setToken(session.token);
      setUser(session.user);
      setSessionMeta({
        expiresAt: session.expiresAt,
        rememberMe: session.rememberMe,
      });
    } else {
      clearStoredSession();
    }

    setLoading(false);
  }, []);

  /**
   * Validate credentials without establishing a session
   * Used for OTP-first login flow
   */
  const validateCredentials = useCallback(async (email, password) => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      const authenticatedUser = authenticateMockUser(email, password);

      if (!authenticatedUser) {
        throw new Error('Invalid email or password');
      }

      return authenticatedUser;
    } catch (err) {
      const errorMessage = err.message || 'Login failed. Please try again.';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Establish authenticated session after OTP verification
   */
  const startSession = useCallback((authenticatedUser, options = {}) => {
    const mockToken = `token_${Date.now()}`;
    const userWithRole = { ...authenticatedUser, role: 'USER' };

    const rememberMe = !!options.rememberMe;
    const expiresAt = Date.now() + (rememberMe ? REMEMBER_ME_DURATION_MS : SHORT_SESSION_DURATION_MS);
    const storage = rememberMe ? localStorage : sessionStorage;

    clearStoredSession();

    setUser(userWithRole);
    setToken(mockToken);
    setSessionMeta({ expiresAt, rememberMe });
    lastActivityRef.current = Date.now();

    storage.setItem('authToken', mockToken);
    storage.setItem('currentUser', JSON.stringify(userWithRole));
    storage.setItem('authTokenExpiresAt', String(expiresAt));
    storage.setItem('authRememberMe', rememberMe ? 'true' : 'false');

    return { user: userWithRole, token: mockToken };
  }, []);

  /**
   * Login function - handles user authentication
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<Object>} - User object and token
   * 
   * FUTURE: Replace mock authentication with:
   * POST /api/auth/login { email, password }
   * Backend will hash password and validate against database
   */
  const login = useCallback(async (email, password, options = {}) => {
    const authenticatedUser = await validateCredentials(email, password);
    return startSession(authenticatedUser, options);
  }, [startSession, validateCredentials]);

  /**
   * Logout function - clears authentication
   */
  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setError(null);
    setSessionMeta(null);

    clearStoredSession();
  }, []);

  /**
   * Register function - handles new user registration
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} - Created user and token
   * 
   * FUTURE: Replace mock registration with:
   * POST /api/auth/register { fullName, email, phone, gender, password }
   * Backend will call: bcrypt.hash(password, 10) before storing
   */
  const register = useCallback(async (userData, options = {}) => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 🔐 Mock registration with password hashing
      // FUTURE: Send plaintext { fullName, email, phone, gender, password } to backend
      // Backend will hash password and store in SQL database
      const registrationResult = registerMockUser(userData);

      if (registrationResult.success) {
        const newUser = {
          ...registrationResult.user,
          role: 'USER',
          kyc_status: 'PENDING',
          createdAt: new Date().toISOString().split('T')[0],
        };

        const autoLogin = options.autoLogin !== false;

        if (autoLogin) {
          const mockToken = `token_${Date.now()}`;
          const expiresAt = Date.now() + SHORT_SESSION_DURATION_MS;

          clearStoredSession();

          setUser(newUser);
          setToken(mockToken);
          setSessionMeta({ expiresAt, rememberMe: false });
          lastActivityRef.current = Date.now();

          sessionStorage.setItem('authToken', mockToken);
          sessionStorage.setItem('currentUser', JSON.stringify(newUser));
          sessionStorage.setItem('authTokenExpiresAt', String(expiresAt));
          sessionStorage.setItem('authRememberMe', 'false');

          return { user: newUser, token: mockToken };
        }

        return { user: newUser, token: null };
      } else {
        throw new Error(registrationResult.error);
      }
    } catch (err) {
      const errorMessage = err.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Update user profile
   * @param {Object} updates - Profile updates
   * @returns {Promise<Object>} - Updated user
   */
  const updateProfile = useCallback(async (updates) => {
    try {
      setLoading(true);
      setError(null);

      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 600));

      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);

      localStorage.setItem('currentUser', JSON.stringify(updatedUser));

      return updatedUser;
    } catch (err) {
      const errorMessage = err.message || 'Profile update failed.';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [user]);

  /**
   * Check if user has specific role
   * @param {string} role - Role to check
   * @returns {boolean}
   */
  const hasRole = useCallback(
    (role) => {
      return user?.role === role;
    },
    [user]
  );

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  const isAuthenticated = useCallback(() => {
    if (!user || !token) {
      return false;
    }

    if (sessionMeta?.expiresAt && sessionMeta.expiresAt <= Date.now()) {
      return false;
    }

    return true;
  }, [user, token, sessionMeta]);

  /**
   * Refresh user data from server
   * @returns {Promise<Object>} - Fresh user data
   */
  const refreshUser = useCallback(async () => {
    try {
      setLoading(true);

      // Mock API call
      // const response = await apiClient.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } })

      await new Promise((resolve) => setTimeout(resolve, 500));

      // In production, update user with fresh data from backend
      return user;
    } catch (err) {
      setError(err.message || 'Failed to refresh user data');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [token, user]);

  // Session expiration + inactivity handling
  useEffect(() => {
    if (!token) {
      return undefined;
    }

    const updateActivity = () => {
      lastActivityRef.current = Date.now();
    };

    const activityEvents = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    activityEvents.forEach((event) => window.addEventListener(event, updateActivity));

    const intervalId = window.setInterval(() => {
      const now = Date.now();
      const session = readStoredSession();

      if (!session) {
        logout();
        return;
      }

      // Validate session purely via expiration timestamp (no token decoding)
      if (session.expiresAt <= now) {
        logout();
        return;
      }

      const idleLimit = session.rememberMe ? IDLE_TIMEOUT_MS_REMEMBER : IDLE_TIMEOUT_MS_SHORT;
      if (now - lastActivityRef.current > idleLimit) {
        logout();
      }
    }, SESSION_CHECK_INTERVAL_MS);

    return () => {
      activityEvents.forEach((event) => window.removeEventListener(event, updateActivity));
      window.clearInterval(intervalId);
    };
  }, [token, logout]);

  const value = {
    user,
    token,
    loading,
    error,
    login,
    validateCredentials,
    startSession,
    logout,
    register,
    updateProfile,
    hasRole,
    isAuthenticated,
    refreshUser,
    setError,
    sessionMeta,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
