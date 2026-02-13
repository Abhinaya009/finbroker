/**
 * Login Page -- Modern FinBroker Design
 */

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Eye, EyeOff, Lock, Mail, AlertCircle, CheckCircle, ShieldCheck,
  ArrowRight, ShoppingBag, TrendingUp, CreditCard, Sparkles,
} from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, error: authError } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (location.state?.registrationSuccess) {
      setSuccessMessage('Account created! Please sign in.');
      navigate('/login', { replace: true, state: { redirectTo: location.state?.redirectTo } });
    }
  }, [location.state, navigate]);

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: Yup.object({
      email: Yup.string().email('Enter a valid email').required('Email is required'),
      password: Yup.string().required('Password is required'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setLocalError(null);
      try {
        await login(values.email, values.password);
        navigate(location.state?.redirectTo || '/dashboard');
      } catch (err) {
        setLocalError(err.message || 'Login failed');
      } finally {
        setSubmitting(false);
      }
    },
  });

  const displayError = localError || authError;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-50 flex flex-col">
      {/* Top Navigation */}
      <nav className="w-full px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg">
            F
          </div>
          <span className="text-lg font-bold text-slate-900">FinBroker</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/marketplace')}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition">
            <ShoppingBag size={16} /> Marketplace
          </button>
          <button onClick={() => navigate('/register')}
            className="px-4 py-2 text-sm font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition">
            Create Account
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-5xl flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left: Hero / Value Prop */}
          <div className="flex-1 max-w-lg hidden lg:block">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold mb-4">
                  <Sparkles size={14} /> Trusted Banking Platform
                </div>
                <h1 className="text-4xl font-bold text-slate-900 leading-tight">
                  Smart banking starts with{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                    FinBroker
                  </span>
                </h1>
                <p className="text-slate-500 mt-3 text-lg leading-relaxed">
                  Compare services, apply instantly, and track your financial journey from one secure workspace.
                </p>
              </div>

              {/* Feature pills */}
              <div className="space-y-3">
                {[
                  { icon: TrendingUp, text: 'Real-time CIBIL score tracking', color: 'text-emerald-600 bg-emerald-50' },
                  { icon: CreditCard, text: 'Compare loans, cards & more', color: 'text-blue-600 bg-blue-50' },
                  { icon: ShieldCheck, text: 'Bank-grade security & KYC', color: 'text-indigo-600 bg-indigo-50' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center`}>
                      <item.icon size={20} />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">{item.text}</span>
                  </div>
                ))}
              </div>

              <button onClick={() => navigate('/marketplace')}
                className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 mt-2 transition group">
                Browse Marketplace without signing in
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right: Login Card */}
          <div className="w-full max-w-md">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200/60 p-8">
              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Lock size={24} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
                <p className="text-slate-500 text-sm mt-1">Sign in to your FinBroker account</p>
              </div>

              {/* Messages */}
              {successMessage && (
                <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm font-semibold mb-5">
                  <CheckCircle size={16} /> {successMessage}
                </div>
              )}
              {displayError && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-semibold mb-5">
                  <AlertCircle size={16} /> {displayError}
                </div>
              )}

              {/* Form */}
              <form onSubmit={formik.handleSubmit} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      name="email"
                      type="email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="you@example.com"
                      disabled={loading}
                      className={`w-full pl-12 pr-4 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                        formik.errors.email && formik.touched.email ? 'border-red-300 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-500'
                      }`}
                    />
                  </div>
                  {formik.touched.email && formik.errors.email && (
                    <p className="mt-1.5 text-sm text-red-600">{formik.errors.email}</p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="Enter your password"
                      disabled={loading}
                      className={`w-full pl-12 pr-12 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                        formik.errors.password && formik.touched.password ? 'border-red-300 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-500'
                      }`}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition">
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {formik.touched.password && formik.errors.password && (
                    <p className="mt-1.5 text-sm text-red-600">{formik.errors.password}</p>
                  )}
                </div>

                {/* Submit */}
                <button type="submit" disabled={loading || formik.isSubmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  {formik.isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Signing in...
                    </span>
                  ) : (
                    <>Sign In <ArrowRight size={18} /></>
                  )}
                </button>
              </form>

              {/* Footer links */}
              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button onClick={() => navigate('/register')}
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition">
                  New here? Create account
                </button>
                <button onClick={() => navigate('/marketplace')}
                  className="text-sm font-medium text-slate-500 hover:text-slate-700 transition flex items-center gap-1">
                  <ShoppingBag size={14} /> Browse Marketplace
                </button>
              </div>
            </div>

            {/* Mobile: feature pills below card */}
            <div className="lg:hidden mt-8 space-y-3">
              {[
                { icon: TrendingUp, text: 'CIBIL score tracking', color: 'text-emerald-600' },
                { icon: CreditCard, text: 'Compare all services', color: 'text-blue-600' },
                { icon: ShieldCheck, text: 'Bank-grade security', color: 'text-indigo-600' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-500">
                  <item.icon size={16} className={item.color} />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
