/**
 * AuthContext -- Real Bank API Authentication
 */

import { createContext, useState, useCallback, useEffect, useContext } from 'react';
import { bankLogin as bankLoginAPI, bankRegister as bankRegisterAPI } from '../services/api';

const AuthContext = createContext(null);

const decodeJwt = (token) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
};

const extractBankUser = (token) => {
  const claims = decodeJwt(token);
  if (!claims) return null;
  return {
    bankId: claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'],
    email: claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] || '',
    bankName: claims['bankName'] || '',
    role: (claims['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || '').toUpperCase(),
  };
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Restore session on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
      const bankUser = extractBankUser(storedToken);
      if (bankUser) {
        setToken(storedToken);
        setUser(bankUser);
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
      const data = await bankLoginAPI(email, password);
      const bankUser = extractBankUser(data.token);
      if (!bankUser) throw new Error('Invalid token');
      localStorage.setItem('authToken', data.token);
      setToken(data.token);
      setUser(bankUser);
      return { user: bankUser, token: data.token };
    } catch (err) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (bankData) => {
    try {
      setLoading(true);
      setError(null);
      const result = await bankRegisterAPI(bankData);
      return result;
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

  const value = {
    user,
    token,
    loading,
    error,
    login,
    register,
    logout,
    setError,
    isAuthenticated: !!user && !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export { AuthContext, AuthProvider, useAuth };
export default AuthContext;
