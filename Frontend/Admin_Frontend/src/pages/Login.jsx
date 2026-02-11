import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Lock, User } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // TODO: REPLACE WITH API CALL
  // HTTP Method: POST
  // Endpoint: /api/auth/login
  // Purpose: Authenticate admin user with credentials
  // Request Body: { adminId: string, password: string }
  // Expected Response: { authToken: string, adminId: string, adminName: string, email: string, role: string }
  // Sample API call (commented out):
  // const response = await fetch('/api/auth/login', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ adminId, password })
  // });
  // const data = await response.json();
  // if (data.authToken) {
  //   localStorage.setItem('authToken', data.authToken);
  //   localStorage.setItem('adminId', data.adminId);
  //   navigate('/dashboard');
  // }

  // MOCK DATA - Remove this when API is ready
  const VALID_ADMIN = {
    adminId: 'admin',
    password: 'admin123'
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // MOCK: Simulating API validation. Replace with actual API call above.
    if (adminId === VALID_ADMIN.adminId && password === VALID_ADMIN.password) {
      // Store auth token in localStorage (in production, use secure methods like httpOnly cookies)
      localStorage.setItem('authToken', 'admin-token-' + Date.now());
      localStorage.setItem('adminId', adminId);
      navigate('/dashboard');
    } else {
      setError('Invalid AdminID or Password');
      setPassword('');
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 flex items-center justify-center p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-8 right-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Login Container */}
      <div className="relative z-10 w-full max-w-md">
        {/* Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[32px] p-8 md:p-10 shadow-2xl">
          {/* Logo Section */}
          <div className="mb-8 flex flex-col items-center">
            {/* FinBroker Logo - FB Design */}
            <div className="mb-4 relative">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-blue-600 rounded-[16px] flex items-center justify-center shadow-lg shadow-indigo-500/50 transform hover:scale-110 transition-transform">
                <span className="text-white font-black text-4xl tracking-tight">FB</span>
              </div>
            </div>

            {/* Brand Name and Tagline */}
            <h1 className="text-3xl font-black text-white mb-2 text-center">FinBroker</h1>
            <p className="text-indigo-200 font-semibold text-sm text-center">One Platform, Every Bank</p>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/30 rounded-[12px] text-red-300 text-sm animate-in fade-in duration-300">
                <AlertCircle size={18} className="flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* AdminID Input */}
            <div className="space-y-2">
              <label htmlFor="adminId" className="block text-sm font-bold text-white">
                AdminID
              </label>
              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-indigo-300 pointer-events-none"
                />
                <input
                  id="adminId"
                  type="text"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  placeholder="Enter your AdminID"
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-[12px] text-white placeholder-white/50 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/50 transition-all"
                  disabled={isLoading}
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-bold text-white">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-indigo-300 pointer-events-none"
                />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-[12px] text-white placeholder-white/50 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/50 transition-all"
                  disabled={isLoading}
                  required
                />
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 disabled:from-slate-500 disabled:to-slate-600 text-white font-black rounded-[12px] transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Info Text */}
          <p className="text-center text-white/60 text-xs mt-6">
            Use <span className="text-indigo-300 font-semibold">admin</span> / <span className="text-indigo-300 font-semibold">admin123</span> for demo
          </p>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <p className="text-white/50 text-sm">
            Secure Admin Portal • FinBroker v1.0
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
