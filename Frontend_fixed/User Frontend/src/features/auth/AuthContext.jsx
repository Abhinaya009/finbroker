/**
 * AuthContext - Authentication State Management
 * Uses real backend APIs. Stores JWT in localStorage only.
 */

import React, { createContext, useState, useCallback, useEffect } from 'react';
import { loginUser, registerUser } from '../../services/api';

export const AuthContext = createContext(null);

const decodeJwt = (token) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
};

const extractUserFromToken = (token) => {
  const claims = decodeJwt(token);
  if (!claims) return null;
  return {
    userId: claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'],
    role: (claims['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || '').toUpperCase(),
    fullName: claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || '',
    email: claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] || '',
    phone: claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/mobilephone'] || '',
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Restore session from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
      const userObj = extractUserFromToken(storedToken);
      if (userObj) {
        setToken(storedToken);
        setUser(userObj);
      } else {
        localStorage.removeItem('authToken');
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      const data = await loginUser(email, password);
      const userObj = extractUserFromToken(data.token);
      if (!userObj) throw new Error('Invalid token received');
      userObj.role = 'USER';

      localStorage.setItem('authToken', data.token);
      setToken(data.token);
      setUser(userObj);
      return { user: userObj, token: data.token };
    } catch (err) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (userData) => {
    try {
      setLoading(true);
      setError(null);
      const data = await registerUser({
        fullName: userData.fullName,
        email: userData.email,
        phoneNumber: userData.phone,
        password: userData.password,
        gender: userData.gender,
      });
      return { success: true, token: data.token };
    } catch (err) {
      setError(err.message || 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setError(null);
    localStorage.removeItem('authToken');
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    return updatedUser;
  }, [user]);

  const hasRole = useCallback((role) => user?.role === role, [user]);
  const isAuthenticated = useCallback(() => !!user && !!token, [user, token]);

  const value = {
    user, token, loading, error,
    login, logout, register, updateProfile,
    hasRole, isAuthenticated, setError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
