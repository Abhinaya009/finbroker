/**
 * Login Page
 * FinBroker Banking Broker Platform
 */

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Eye, EyeOff, Lock, Mail, Shield } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import AuthLayout from '../../../components/layout/AuthLayout';
import AuthHeader from '../components/AuthHeader';
import AuthForm from '../components/AuthForm';
import FormInput from '../../../components/ui/Input';
import HelperText from '../components/HelperText';
import PrimaryButton from '../../../components/ui/Button';
import AuthSecurityPanel from '../components/AuthSecurityPanel';

const DEFAULT_LOGIN_FORM = {
  email: '',
  password: '',
};

const DEFAULT_DEMO_CREDENTIALS = {
  email: 'demo@finbroker.com',
  password: 'Demo@2025',
};

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, error: authError } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const registered = location.state?.registrationSuccess;
    if (registered) {
      setSuccessMessage('Account created successfully. Please log in to continue.');
      navigate('/login', {
        replace: true,
        state: {
          redirectTo: location.state?.redirectTo,
          serviceId: location.state?.serviceId,
        },
      });
    }
  }, [location.state, navigate]);

  const loginSchema = Yup.object({
    email: Yup.string().email('Enter a valid email').required('Email is required'),
    password: Yup.string().required('Password is required'),
  });

  const loginFormik = useFormik({
    initialValues: DEFAULT_LOGIN_FORM,
    validationSchema: loginSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setLocalError(null);
      try {
        await login(values.email, values.password, { rememberMe: false });
        const redirectTo = location.state?.redirectTo || '/dashboard';
        const redirectState = location.state?.serviceId
          ? { serviceId: location.state.serviceId }
          : undefined;
        navigate(redirectTo, { state: redirectState });
      } catch (err) {
        setLocalError(err.message || 'Login failed. Please try again.');
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <AuthLayout visual={<AuthSecurityPanel />}>
      <AuthHeader
        eyebrow="Client Access"
        title="Secure login to FinBroker"
        subtitle="Sign in to access banking services with OTP-secured verification."
      />

      {successMessage && <HelperText tone="success">{successMessage}</HelperText>}

      {(localError || authError) && (
        <HelperText tone="danger" className="mt-4">
          <div className="flex items-start gap-2">
            <Shield size={16} className="mt-0.5" />
            <span>{localError || authError}</span>
          </div>
        </HelperText>
      )}

      <HelperText className="mt-4 text-[13px]">
        Demo login: {DEFAULT_DEMO_CREDENTIALS.email} / {DEFAULT_DEMO_CREDENTIALS.password}
      </HelperText>

      <AuthForm onSubmit={loginFormik.handleSubmit} className="mt-6">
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
        />

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold text-[#043730]">
              Password <span className="text-[#EE5B47]">*</span>
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-sm text-[#6C707B] hover:text-[#043730] transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6C707B] pointer-events-none">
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
                focus:outline-none focus:ring-2 focus:ring-[#043730] focus:border-transparent
                transition-all duration-200 disabled:bg-slate-100 disabled:cursor-not-allowed
                text-[#043730] placeholder-[#6C707B]
                ${loginFormik.errors.password && loginFormik.touched.password ? 'border-[#EE5B47] focus:ring-[#EE5B47]' : ''}
              `}
            />
          </div>

          {loginFormik.touched.password && loginFormik.errors.password && (
            <p className="mt-2 text-sm text-[#EE5B47]">{loginFormik.errors.password}</p>
          )}
        </div>

        <PrimaryButton type="submit" disabled={loading || loginFormik.isSubmitting}>
          {loginFormik.isSubmitting ? 'Signing in...' : 'Continue'}
        </PrimaryButton>
      </AuthForm>

      <div className="mt-6 flex items-center justify-between text-sm text-[#6C707B]">
        <span>Secure sign-in is enabled for your account.</span>
        <button
          type="button"
          onClick={() => navigate('/register')}
          className="font-semibold text-[#120091] hover:text-[#043730] transition-colors"
        >
          Create account
        </button>
      </div>
    </AuthLayout>
  );
}
