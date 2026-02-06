/**
 * Unified Authentication Page
 * FinBroker Banking Broker Platform
 * 
 * Features:
 * - Single page with Login & Register tabs
 * - Smooth animated transitions between modes
 * - Enterprise-grade fintech UI/UX
 * - Password strength indicator
 * - Comprehensive form validation
 * - Mock/hashed authentication (production-ready)
 * 
 * ARCHITECTURE NOTE:
 * This page is designed to work seamlessly with backend integration.
 * When SQL backend + REST APIs are ready:
 * 1. Import { login, register } from '../services/authService'
 * 2. Call API endpoints instead of AuthContext methods
 * 3. NO UI components or animations need to change
 * 4. Password hashing moves entirely to backend
 */

import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Lock,
  Mail,
  Phone,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import FormInput from '../../components/auth/FormInput';
import GenderSelector from '../../components/auth/GenderSelector';
import PasswordStrengthIndicator from '../../components/auth/PasswordStrengthIndicator';

const DEFAULT_LOGIN_FORM = {
  email: '',
  password: '',
  rememberMe: false,
};

const DEFAULT_REGISTER_FORM = {
  fullName: '',
  email: '',
  phone: '',
  gender: '',
  password: '',
  passwordConfirm: '',
  termsAccepted: false,
};

export default function LoginPage({ onAuthSuccess }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register, loading, error: authError } = useAuth();

  // Mode: 'login' or 'register'
  const [mode, setMode] = useState('login');

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  // Local error state
  const [localError, setLocalError] = useState(null);

  const loginSchema = Yup.object({
    email: Yup.string().email('Enter a valid email').required('Email is required'),
    password: Yup.string().required('Password is required'),
    rememberMe: Yup.boolean(),
  });

  const registerSchema = Yup.object({
    fullName: Yup.string()
      .min(3, 'Full name must be at least 3 characters')
      .required('Full name is required'),
    email: Yup.string().email('Enter a valid email').required('Email is required'),
    phone: Yup.string()
      .matches(/^(\+91|0)?[6-9]\d{9}$/, 'Enter a valid phone number')
      .required('Phone number is required'),
    gender: Yup.string().oneOf(['Male', 'Female', 'Other'], 'Select a valid gender').required('Gender is required'),
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .matches(/[A-Z]/, 'Include at least one uppercase letter')
      .matches(/[a-z]/, 'Include at least one lowercase letter')
      .matches(/\d/, 'Include at least one number')
      .matches(/[@#$%!&*]/, 'Include at least one special character')
      .required('Password is required'),
    passwordConfirm: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords do not match')
      .required('Please confirm your password'),
    termsAccepted: Yup.boolean().oneOf([true], 'You must accept Terms & Conditions to continue'),
  });

  const storeMockSession = (rememberMe) => {
    // TODO: Replace with backend token handling and secure cookie storage.
    const token = `mock-jwt-${Date.now()}`;
    if (rememberMe) {
      localStorage.setItem('finbroker_token', token);
      localStorage.setItem('finbroker_session', '2d');
      sessionStorage.removeItem('finbroker_token');
      return;
    }
    sessionStorage.setItem('finbroker_token', token);
    sessionStorage.setItem('finbroker_session', 'short');
    localStorage.removeItem('finbroker_token');
  };

  const loginFormik = useFormik({
    initialValues: DEFAULT_LOGIN_FORM,
    validationSchema: loginSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setLocalError(null);
      try {
        // TODO: Replace with backend API call when auth service is available.
        await login(values.email, values.password, { rememberMe: values.rememberMe });
        storeMockSession(values.rememberMe);
        if (onAuthSuccess) onAuthSuccess();
        navigate('/dashboard');
      } catch (err) {
        setLocalError(err.message || 'Login failed. Please try again.');
      } finally {
        setSubmitting(false);
      }
    },
  });

  const registerFormik = useFormik({
    initialValues: DEFAULT_REGISTER_FORM,
    validationSchema: registerSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setLocalError(null);
      try {
        // TODO: Replace with backend API call when auth service is available.
        await register(values);
        storeMockSession(true);
        if (onAuthSuccess) onAuthSuccess();
        navigate('/dashboard');
      } catch (err) {
        setLocalError(err.message || 'Registration failed. Please try again.');
      } finally {
        setSubmitting(false);
      }
    },
  });

  // Clear errors and form state when switching modes
  useEffect(() => {
    setLocalError(null);
    setShowPassword(false);
    setShowPasswordConfirm(false);
    loginFormik.resetForm();
    registerFormik.resetForm();
  }, [mode]);

  useEffect(() => {
    const targetMode = location.state?.mode;
    if (targetMode === 'login' || targetMode === 'register') {
      setMode(targetMode);
    }
  }, [location.state]);

  // ==================== ANIMATION VARIANTS ====================

  const containerVariants = {
    initial: { opacity: 0, y: 14 },
    enter: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
  };

  const tabVariants = {
    initial: (direction) => ({
      x: direction === 'left' ? 24 : -24,
      opacity: 0,
    }),
    enter: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (direction) => ({
      x: direction === 'left' ? -24 : 24,
      opacity: 0,
      transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <div
      className="relative min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-slate-100 flex items-center justify-center px-4 py-10"
      style={{ fontFamily: "'Manrope', 'Segoe UI', sans-serif" }}
    >
      <div className="absolute inset-0">
        <div className="absolute -top-20 right-0 h-64 w-64 bg-indigo-200/30 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-0 h-72 w-72 bg-blue-200/30 blur-3xl rounded-full" />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-6xl"
        variants={containerVariants}
        initial="initial"
        animate="enter"
        transition={{ duration: 0.35 }}
      >
        <div className="grid lg:grid-cols-[1.1fr_1fr] bg-white rounded-[32px] shadow-2xl overflow-hidden border border-slate-100">
          <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 text-white p-10 lg:p-12">
            <div className="absolute inset-0">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 rounded-full" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full" />
            </div>
            <div className="relative z-10 space-y-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center">
                  <span className="text-2xl font-black">F</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-indigo-200">FinBroker</p>
                  <h1 className="text-3xl font-black">
                    {mode === 'login' ? 'Secure Client Access' : 'Start Your FinBroker Profile'}
                  </h1>
                </div>
              </div>

              <div className="space-y-5">
                <p className="text-indigo-100 text-lg leading-relaxed">
                  {mode === 'login'
                    ? 'Access your portfolio, service status, and credit insights from one secure workspace.'
                    : 'Create your FinBroker profile to unlock banking-grade recommendations and services.'}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {mode === 'login' ? (
                    <>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-wider text-indigo-200">Security</p>
                        <p className="text-sm font-semibold text-white mt-1">256-bit encryption</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-wider text-indigo-200">Compliance</p>
                        <p className="text-sm font-semibold text-white mt-1">RBI-ready workflows</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-wider text-indigo-200">Onboarding</p>
                        <p className="text-sm font-semibold text-white mt-1">KYC-ready profile setup</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-wider text-indigo-200">Readiness</p>
                        <p className="text-sm font-semibold text-white mt-1">Document vault enabled</p>
                      </div>
                    </>
                  )}
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-3">
                  <p className="text-xs uppercase tracking-wider text-indigo-200">
                    {mode === 'login' ? 'Client Promise' : 'Onboarding Benefits'}
                  </p>
                  <ul className="space-y-2 text-sm text-indigo-100">
                    {mode === 'login' ? (
                      <>
                        <li className="flex items-center gap-2">
                          <ShieldCheck size={16} className="text-indigo-200" />
                          Bank-grade authentication and monitoring
                        </li>
                        <li className="flex items-center gap-2">
                          <ShieldCheck size={16} className="text-indigo-200" />
                          Transparent service timelines and status
                        </li>
                        <li className="flex items-center gap-2">
                          <ShieldCheck size={16} className="text-indigo-200" />
                          Secure data exchange with lenders
                        </li>
                      </>
                    ) : (
                      <>
                        <li className="flex items-center gap-2">
                          <ShieldCheck size={16} className="text-indigo-200" />
                          Faster verification with prefilled KYC
                        </li>
                        <li className="flex items-center gap-2">
                          <ShieldCheck size={16} className="text-indigo-200" />
                          Personalized credit and lending recommendations
                        </li>
                        <li className="flex items-center gap-2">
                          <ShieldCheck size={16} className="text-indigo-200" />
                          One dashboard for all applications
                        </li>
                      </>
                    )}
                  </ul>
                </div>
                {mode === 'register' && (
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-3">
                    <p className="text-xs uppercase tracking-wider text-indigo-200">Next Steps</p>
                    <div className="space-y-2 text-sm text-indigo-100">
                      <div className="flex items-center justify-between">
                        <span>Profile verification</span>
                        <span className="text-indigo-200">Within 24 hrs</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Service matching</span>
                        <span className="text-indigo-200">Instant</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Application readiness</span>
                        <span className="text-indigo-200">48 hrs</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-indigo-200">
                {mode === 'login' ? (
                  <>
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">HDFC Bank</span>
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">ICICI Bank</span>
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">SBI</span>
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Axis Bank</span>
                  </>
                ) : (
                  <>
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Kotak Bank</span>
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">IDFC First</span>
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Yes Bank</span>
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">IndusInd</span>
                  </>
                )}
              </div>
            </div>
          </section>

          <section className="p-8 sm:p-10 lg:p-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400">Client Access</p>
                <h2 className="text-3xl font-black text-slate-900 mt-2">
                  {mode === 'login' ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                  {mode === 'login'
                    ? 'Sign in to continue to your FinBroker workspace.'
                    : 'Register to unlock credit insights and service tracking.'}
                </p>
              </div>
              <div className="hidden lg:flex items-center gap-2 bg-slate-100 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    mode === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Register
                </button>
              </div>
            </div>

            <div className="flex lg:hidden items-center gap-2 bg-slate-100 rounded-xl p-1 mb-8">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`flex-1 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`flex-1 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  mode === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
                }`}
              >
                Register
              </button>
            </div>

            <AnimatePresence mode="wait" custom={mode === 'login' ? 'left' : 'right'}>
              {mode === 'login' && (
                <motion.form
                  key="login-form"
                  onSubmit={loginFormik.handleSubmit}
                  variants={tabVariants}
                  initial="initial"
                  animate="enter"
                  exit="exit"
                  custom={mode === 'login' ? 'left' : 'right'}
                  className="space-y-5"
                >
                  {/* Error Message */}
                  {(localError || authError) && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3"
                    >
                      <div className="text-red-600 flex-shrink-0 mt-0.5">
                        <Shield size={18} />
                      </div>
                      <p className="text-sm text-red-700 font-medium">
                        {localError || authError}
                      </p>
                    </motion.div>
                  )}

                  {/* Email Field */}
                  <FormInput
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={loginFormik.values.email}
                    onChange={loginFormik.handleChange}
                    onBlur={loginFormik.handleBlur}
                    error={loginFormik.errors.email}
                    touched={loginFormik.touched.email}
                    icon={Mail}
                    required
                    helperText="We'll never share your email"
                  />

                  {/* Password Field */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-semibold text-slate-900">
                        Password <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                        <Lock size={18} />
                      </div>

                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Enter your password"
                        value={loginFormik.values.password}
                        onChange={loginFormik.handleChange}
                        onBlur={loginFormik.handleBlur}
                        disabled={loading}
                        className={`
                          w-full pl-10 px-4 py-3 border border-slate-300 rounded-lg
                          focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent
                          transition-all duration-200 disabled:bg-slate-100 disabled:cursor-not-allowed
                          ${loginFormik.errors.password && loginFormik.touched.password ? 'border-red-500 focus:ring-red-500' : ''}
                        `}
                      />
                    </div>

                    {loginFormik.touched.password && loginFormik.errors.password && (
                      <p className="mt-2 text-sm text-red-600">{loginFormik.errors.password}</p>
                    )}
                  </div>

                  {/* Remember Me + Forgot Password */}
                  <div className="flex items-center justify-between gap-4">
                    <label className="flex items-center gap-2 text-sm text-slate-600">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={loginFormik.values.rememberMe}
                        onChange={loginFormik.handleChange}
                        className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                      />
                      Remember me (2 days)
                    </label>
                    <button
                      type="button"
                      className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                    >
                      Forgot your password?
                    </button>
                  </div>

                  <p className="text-xs text-slate-500">
                    Session length follows your selection for secure access.
                  </p>

                  {/* Trust Badge */}
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-green-600" />
                    <p className="text-xs text-green-700">
                      Secure, encrypted access with continuous monitoring.
                    </p>
                  </div>

                  {/* Login Button */}
                  <button
                    type="submit"
                    disabled={loading || loginFormik.isSubmitting}
                    className={`
                      w-full py-3 px-4 rounded-lg font-bold text-white transition-all duration-200
                      flex items-center justify-center gap-2
                      ${
                        loading || loginFormik.isSubmitting
                          ? 'bg-slate-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 active:scale-95'
                      }
                    `}
                  >
                    {loading || loginFormik.isSubmitting ? (
                      <>
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                        Logging in...
                      </>
                    ) : (
                      <>
                        <Lock size={18} />
                        Login Securely
                      </>
                    )}
                  </button>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                    <p className="font-semibold text-slate-700">Need help?</p>
                    <p className="mt-1">Contact support at support@finbroker.in or call +91 1860 1800.</p>
                  </div>
                </motion.form>
              )}

              {mode === 'register' && (
                <motion.form
                  key="register-form"
                  onSubmit={registerFormik.handleSubmit}
                  variants={tabVariants}
                  initial="initial"
                  animate="enter"
                  exit="exit"
                  custom={mode === 'register' ? 'left' : 'right'}
                  className="space-y-5"
                >
                  {/* Error Message */}
                  {(localError || authError) && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3"
                    >
                      <div className="text-red-600 flex-shrink-0 mt-0.5">
                        <Shield size={18} />
                      </div>
                      <p className="text-sm text-red-700 font-medium">
                        {localError || authError}
                      </p>
                    </motion.div>
                  )}

                  <div className="grid gap-5 lg:grid-cols-2">
                    {/* Full Name */}
                    <FormInput
                      label="Full Name"
                      name="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      value={registerFormik.values.fullName}
                      onChange={registerFormik.handleChange}
                      onBlur={registerFormik.handleBlur}
                      error={registerFormik.errors.fullName}
                      touched={registerFormik.touched.fullName}
                      icon={User}
                      required
                    />

                    {/* Email */}
                    <FormInput
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={registerFormik.values.email}
                      onChange={registerFormik.handleChange}
                      onBlur={registerFormik.handleBlur}
                      error={registerFormik.errors.email}
                      touched={registerFormik.touched.email}
                      icon={Mail}
                      required
                    />

                    {/* Phone */}
                    <FormInput
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={registerFormik.values.phone}
                      onChange={registerFormik.handleChange}
                      onBlur={registerFormik.handleBlur}
                      error={registerFormik.errors.phone}
                      touched={registerFormik.touched.phone}
                      icon={Phone}
                      required
                    />

                    {/* Gender */}
                    <GenderSelector
                      label="Gender"
                      name="gender"
                      value={registerFormik.values.gender}
                      onChange={(value) => {
                        registerFormik.setFieldValue('gender', value);
                        registerFormik.setFieldTouched('gender', true, false);
                      }}
                      error={registerFormik.errors.gender}
                      touched={registerFormik.touched.gender}
                      required
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-semibold text-slate-900">
                        Password <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                        <Lock size={18} />
                      </div>

                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Create a strong password"
                        value={registerFormik.values.password}
                        onChange={registerFormik.handleChange}
                        onBlur={registerFormik.handleBlur}
                        disabled={loading}
                        className={`
                          w-full pl-10 px-4 py-3 border border-slate-300 rounded-lg
                          focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent
                          transition-all duration-200 disabled:bg-slate-100 disabled:cursor-not-allowed
                          ${registerFormik.errors.password && registerFormik.touched.password ? 'border-red-500 focus:ring-red-500' : ''}
                        `}
                      />
                    </div>

                    {registerFormik.touched.password && registerFormik.errors.password && (
                      <p className="mt-2 text-sm text-red-600">{registerFormik.errors.password}</p>
                    )}

                    {/* Password Strength Indicator */}
                    {registerFormik.values.password && (
                      <div className="mt-3">
                        <PasswordStrengthIndicator password={registerFormik.values.password} />
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-semibold text-slate-900">
                        Confirm Password <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                        className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                      >
                        {showPasswordConfirm ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                        <Lock size={18} />
                      </div>

                      <input
                        type={showPasswordConfirm ? 'text' : 'password'}
                        name="passwordConfirm"
                        placeholder="Re-enter your password"
                        value={registerFormik.values.passwordConfirm}
                        onChange={registerFormik.handleChange}
                        onBlur={registerFormik.handleBlur}
                        disabled={loading}
                        className={`
                          w-full pl-10 px-4 py-3 border border-slate-300 rounded-lg
                          focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent
                          transition-all duration-200 disabled:bg-slate-100 disabled:cursor-not-allowed
                          ${registerFormik.errors.passwordConfirm && registerFormik.touched.passwordConfirm ? 'border-red-500 focus:ring-red-500' : ''}
                        `}
                      />
                    </div>

                    {registerFormik.touched.passwordConfirm && registerFormik.errors.passwordConfirm && (
                      <p className="mt-2 text-sm text-red-600">{registerFormik.errors.passwordConfirm}</p>
                    )}
                  </div>

                  {/* Terms & Conditions */}
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="termsAccepted"
                        name="termsAccepted"
                        checked={registerFormik.values.termsAccepted}
                        onChange={registerFormik.handleChange}
                        className="mt-1 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                      />
                      <label htmlFor="termsAccepted" className="text-xs text-slate-600">
                        I agree to the{' '}
                        <button
                          type="button"
                          className="text-indigo-600 hover:text-indigo-700 font-semibold"
                        >
                          Terms & Conditions
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          className="text-indigo-600 hover:text-indigo-700 font-semibold"
                        >
                          Privacy Policy
                        </button>
                      </label>
                    </div>

                    {registerFormik.touched.termsAccepted && registerFormik.errors.termsAccepted && (
                      <p className="text-sm text-red-600 flex items-center gap-1">
                        <Shield size={16} />
                        <span>{registerFormik.errors.termsAccepted}</span>
                      </p>
                    )}
                  </div>

                  {/* Register Button */}
                  <button
                    type="submit"
                    disabled={loading || registerFormik.isSubmitting}
                    className={`
                      w-full py-3 px-4 rounded-lg font-bold text-white transition-all duration-200
                      flex items-center justify-center gap-2
                      ${
                        loading || registerFormik.isSubmitting
                          ? 'bg-slate-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 active:scale-95'
                      }
                    `}
                  >
                    {loading || registerFormik.isSubmitting ? (
                      <>
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        <Shield size={18} />
                        Create Account
                      </>
                    )}
                  </button>

                  {/* Security note */}
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
                    <Shield size={16} className="text-blue-600" />
                    <p className="text-xs text-blue-700">
                      Your onboarding data is protected with bank-grade encryption.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                    <p className="font-semibold text-slate-700">What happens next?</p>
                    <p className="mt-1">You can immediately access services and submit applications after sign up.</p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
            <p className="text-xs text-slate-400 mt-8">
              By continuing, you acknowledge FinBroker's secure data handling practices.
            </p>
          </section>
        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          © 2025 FinBroker. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
