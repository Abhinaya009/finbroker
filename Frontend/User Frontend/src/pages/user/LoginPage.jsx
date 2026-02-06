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
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Mail,
  Phone,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  Shield,
  Landmark,
  CreditCard,
  FileCheck,
  ShieldCheck,
} from 'lucide-react';
import FormInput from '../../components/auth/FormInput';
import GenderSelector from '../../components/auth/GenderSelector';
import PasswordStrengthIndicator from '../../components/auth/PasswordStrengthIndicator';
import { validateLoginForm, validateRegistrationForm } from '../../utils/validation';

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

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, register, loading, error: authError } = useAuth();

  // Mode: 'login' or 'register'
  const [mode, setMode] = useState('login');

  // Login form state
  const [loginForm, setLoginForm] = useState(DEFAULT_LOGIN_FORM);
  const [loginTouched, setLoginTouched] = useState({});
  const [loginErrors, setLoginErrors] = useState({});

  // Register form state
  const [registerForm, setRegisterForm] = useState(DEFAULT_REGISTER_FORM);
  const [registerTouched, setRegisterTouched] = useState({});
  const [registerErrors, setRegisterErrors] = useState({});

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  // Local error state
  const [localError, setLocalError] = useState(null);

  // Clear errors and form state when switching modes
  useEffect(() => {
    setLocalError(null);
    setLoginErrors({});
    setRegisterErrors({});
    setLoginTouched({});
    setRegisterTouched({});
    setShowPassword(false);
    setShowPasswordConfirm(false);

    if (mode === 'login') {
      setRegisterForm(DEFAULT_REGISTER_FORM);
    } else {
      setLoginForm(DEFAULT_LOGIN_FORM);
    }
  }, [mode]);

  // ==================== LOGIN FORM HANDLERS ====================

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    setLoginForm((prev) => ({ ...prev, [name]: newValue }));

    // Clear error for this field when user starts typing
    if (loginErrors[name]) {
      setLoginErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleLoginBlur = (e) => {
    const { name } = e.target;
    setLoginTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);

    // Validate form
    const validation = validateLoginForm(loginForm);
    if (!validation.valid) {
      setLoginErrors(validation.errors);
      return;
    }

    try {
      await login(loginForm.email, loginForm.password, {
        rememberMe: loginForm.rememberMe,
      });
      navigate('/');
    } catch (err) {
      setLocalError(err.message || 'Login failed. Please try again.');
    }
  };

  // ==================== REGISTER FORM HANDLERS ====================

  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;

    setRegisterForm((prev) => ({ ...prev, [name]: newValue }));

    // Clear error for this field when user starts typing
    if (registerErrors[name]) {
      setRegisterErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleRegisterBlur = (e) => {
    const { name } = e.target;
    setRegisterTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);

    // Mark all fields as touched
    setRegisterTouched({
      fullName: true,
      email: true,
      phone: true,
      gender: true,
      password: true,
      passwordConfirm: true,
      termsAccepted: true,
    });

    // Validate form
    const validation = validateRegistrationForm(registerForm);
    if (!validation.valid) {
      setRegisterErrors(validation.errors);
      return;
    }

    try {
      await register(registerForm);
      navigate('/');
    } catch (err) {
      setLocalError(err.message || 'Registration failed. Please try again.');
    }
  };

  // ==================== ANIMATION VARIANTS ====================

  const containerVariants = {
    initial: { opacity: 0, y: 20 },
    enter: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const tabVariants = {
    initial: (direction) => ({
      x: direction === 'left' ? 50 : -50,
      opacity: 0,
    }),
    enter: {
      x: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 30 },
    },
    exit: (direction) => ({
      x: direction === 'left' ? -50 : 50,
      opacity: 0,
      transition: { type: 'spring', stiffness: 300, damping: 30 },
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-50 flex items-start lg:items-center justify-center px-4 py-8 lg:py-12">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none" />

      {/* Main Container */}
      <motion.div
        className="w-full max-w-md sm:max-w-lg lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl relative z-10"
        variants={containerVariants}
        initial="initial"
        animate="enter"
        transition={{ duration: 0.5 }}
      >
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Left Column */}
          <div className="flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-900 px-6 sm:px-8 lg:px-10 py-10 lg:py-12">
              {/* Logo */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                  <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-900">
                    F
                  </div>
                </div>
              </div>

              {/* Title & Tagline */}
              <h1 className="text-3xl font-bold text-white text-center mb-2">FinBroker</h1>
              <p className="text-indigo-100 text-center text-sm">
                {mode === 'login'
                  ? 'Access smarter banking decisions'
                  : 'Start your personalized financial journey'}
              </p>
            </div>

            {/* Bank-Themed Transition Bar */}
            <div className="px-6 sm:px-8 lg:px-10 py-4 bg-slate-50/80 border-b border-slate-200">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`flow-${mode}`}
                  initial={{ opacity: 0, x: mode === 'login' ? -24 : 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: mode === 'login' ? 24 : -24 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="flex items-center text-xs text-slate-600"
                >
                  <div className="flex items-center gap-2 font-semibold text-slate-700">
                    <Landmark size={14} className="text-indigo-600" />
                    <span>Verification</span>
                  </div>
                  <div className="flex-1 mx-3 h-px bg-gradient-to-r from-indigo-200 via-indigo-400 to-indigo-200" />
                  <div className="flex items-center gap-2 font-semibold text-slate-700">
                    {mode === 'login' ? (
                      <ShieldCheck size={14} className="text-indigo-600" />
                    ) : (
                      <FileCheck size={14} className="text-indigo-600" />
                    )}
                    <span>{mode === 'login' ? 'Secure Access' : 'Account Approved'}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tab Navigation */}
            <div className="flex border-b border-slate-200">
              <button
                onClick={() => setMode('login')}
                className={`flex-1 py-4 px-6 font-semibold text-sm transition-all relative ${
                  mode === 'login'
                    ? 'text-indigo-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Login
                {mode === 'login' && (
                  <motion.div
                    layoutId="tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>

              <button
                onClick={() => setMode('register')}
                className={`flex-1 py-4 px-6 font-semibold text-sm transition-all relative ${
                  mode === 'register'
                    ? 'text-indigo-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Register
                {mode === 'register' && (
                  <motion.div
                    layoutId="tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            </div>

            {/* Content */}
            <div className="px-6 sm:px-8 lg:px-10 py-7 lg:py-6">
              <AnimatePresence mode="wait" custom={mode === 'login' ? 'left' : 'right'}>
              {/* LOGIN FORM */}
              {mode === 'login' && (
                <motion.form
                  key="login-form"
                  onSubmit={handleLoginSubmit}
                  variants={tabVariants}
                  initial="initial"
                  animate="enter"
                  exit="exit"
                  custom={mode === 'login' ? 'left' : 'right'}
                  className="space-y-5 lg:space-y-4"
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
                    value={loginForm.email}
                    onChange={handleLoginChange}
                    onBlur={handleLoginBlur}
                    error={loginErrors.email}
                    touched={loginTouched.email}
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
                        value={loginForm.password}
                        onChange={handleLoginChange}
                        onBlur={handleLoginBlur}
                        disabled={loading}
                        className={`
                          w-full pl-10 px-4 py-3 border border-slate-300 rounded-lg
                          focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent
                          transition-all duration-200 disabled:bg-slate-100 disabled:cursor-not-allowed
                          ${loginErrors.password ? 'border-red-500 focus:ring-red-500' : ''}
                        `}
                      />
                    </div>

                    {loginTouched.password && loginErrors.password && (
                      <p className="mt-2 text-sm text-red-600">{loginErrors.password}</p>
                    )}
                  </div>

                  {/* Remember Me + Forgot Password */}
                  <div className="flex items-center justify-between gap-4">
                    <label className="flex items-center gap-2 text-sm text-slate-600">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={loginForm.rememberMe}
                        onChange={handleLoginChange}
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
                    Session duration aligns with your selection for secure access.
                  </p>

                  {/* Trust Badge */}
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-green-600" />
                    <p className="text-xs text-green-700">
                      Your credentials are securely encrypted and protected.
                    </p>
                  </div>

                  {/* Login Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className={`
                      w-full py-3 px-4 rounded-lg font-bold text-white transition-all duration-200
                      flex items-center justify-center gap-2
                      ${
                        loading
                          ? 'bg-slate-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 active:scale-95'
                      }
                    `}
                  >
                    {loading ? (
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

                </motion.form>
              )}

              {/* REGISTER FORM */}
              {mode === 'register' && (
                <motion.form
                  key="register-form"
                  onSubmit={handleRegisterSubmit}
                  variants={tabVariants}
                  initial="initial"
                  animate="enter"
                  exit="exit"
                  custom={mode === 'register' ? 'left' : 'right'}
                  className="space-y-5 lg:space-y-4"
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
                      value={registerForm.fullName}
                      onChange={handleRegisterChange}
                      onBlur={handleRegisterBlur}
                      error={registerErrors.fullName}
                      touched={registerTouched.fullName}
                      icon={User}
                      required
                    />

                    {/* Email */}
                    <FormInput
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={registerForm.email}
                      onChange={handleRegisterChange}
                      onBlur={handleRegisterBlur}
                      error={registerErrors.email}
                      touched={registerTouched.email}
                      icon={Mail}
                      required
                    />

                    {/* Phone */}
                    <FormInput
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={registerForm.phone}
                      onChange={handleRegisterChange}
                      onBlur={handleRegisterBlur}
                      error={registerErrors.phone}
                      touched={registerTouched.phone}
                      icon={Phone}
                      required
                    />

                    {/* Gender */}
                    <GenderSelector
                      label="Gender"
                      name="gender"
                      value={registerForm.gender}
                      onChange={(value) =>
                        setRegisterForm((prev) => ({ ...prev, gender: value }))
                      }
                      error={registerErrors.gender}
                      touched={registerTouched.gender}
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
                        value={registerForm.password}
                        onChange={handleRegisterChange}
                        onBlur={handleRegisterBlur}
                        disabled={loading}
                        className={`
                          w-full pl-10 px-4 py-3 border border-slate-300 rounded-lg
                          focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent
                          transition-all duration-200 disabled:bg-slate-100 disabled:cursor-not-allowed
                          ${registerErrors.password ? 'border-red-500 focus:ring-red-500' : ''}
                        `}
                      />
                    </div>

                    {registerTouched.password && registerErrors.password && (
                      <p className="mt-2 text-sm text-red-600">{registerErrors.password}</p>
                    )}

                    {/* Password Strength Indicator */}
                    {registerForm.password && (
                      <div className="mt-3">
                        <PasswordStrengthIndicator password={registerForm.password} />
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
                        value={registerForm.passwordConfirm}
                        onChange={handleRegisterChange}
                        onBlur={handleRegisterBlur}
                        disabled={loading}
                        className={`
                          w-full pl-10 px-4 py-3 border border-slate-300 rounded-lg
                          focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent
                          transition-all duration-200 disabled:bg-slate-100 disabled:cursor-not-allowed
                          ${registerErrors.passwordConfirm ? 'border-red-500 focus:ring-red-500' : ''}
                        `}
                      />
                    </div>

                    {registerTouched.passwordConfirm && registerErrors.passwordConfirm && (
                      <p className="mt-2 text-sm text-red-600">{registerErrors.passwordConfirm}</p>
                    )}
                  </div>

                  {/* Terms & Conditions */}
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="termsAccepted"
                        name="termsAccepted"
                        checked={registerForm.termsAccepted}
                        onChange={handleRegisterChange}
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

                    {registerTouched.termsAccepted && registerErrors.termsAccepted && (
                      <p className="text-sm text-red-600 flex items-center gap-1">
                        <Shield size={16} />
                        <span>{registerErrors.termsAccepted}</span>
                      </p>
                    )}
                  </div>

                  {/* Register Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className={`
                      w-full py-3 px-4 rounded-lg font-bold text-white transition-all duration-200
                      flex items-center justify-center gap-2
                      ${
                        loading
                          ? 'bg-slate-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 active:scale-95'
                      }
                    `}
                  >
                    {loading ? (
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
                      Your information is encrypted and protected.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-600 mt-6">
          © 2025 FinBroker. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
