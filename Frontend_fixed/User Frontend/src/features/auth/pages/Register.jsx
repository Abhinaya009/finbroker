/**
 * Register Page
 * FinBroker Banking Broker Platform
 */

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Eye, EyeOff, Lock, Mail, Phone, Shield, User } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import AuthLayout from '../../../components/layout/AuthLayout';
import AuthHeader from '../components/AuthHeader';
import AuthForm from '../components/AuthForm';
import FormInput from '../../../components/ui/Input';
import GenderSelector from '../components/GenderSelector';
import HelperText from '../components/HelperText';
import PrimaryButton from '../../../components/ui/Button';
import AuthSecurityPanel from '../components/AuthSecurityPanel';

const DEFAULT_REGISTER_FORM = {
  fullName: '',
  email: '',
  phone: '',
  gender: '',
  password: '',
  passwordConfirm: '',
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { register, loading, error: authError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [localError, setLocalError] = useState(null);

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
      .required('Password is required'),
    passwordConfirm: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords do not match')
      .required('Please confirm your password'),
  });

  const registerFormik = useFormik({
    initialValues: DEFAULT_REGISTER_FORM,
    validationSchema: registerSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setLocalError(null);
      try {
        await register(values, { autoLogin: false });
        navigate('/login', {
          state: {
            registrationSuccess: true,
            redirectTo: location.state?.redirectTo,
            serviceId: location.state?.serviceId,
          },
        });
      } catch (err) {
        setLocalError(err.message || 'Registration failed. Please try again.');
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <AuthLayout maxWidthClass="max-w-2xl" visual={<AuthSecurityPanel />}>
      <AuthHeader
        eyebrow="Get Started"
        title="Create your FinBroker account"
        subtitle="Set up your account to explore and apply for banking services in one secure place."
      />

      {(localError || authError) && (
        <HelperText tone="danger" className="mt-4">
          <div className="flex items-start gap-2">
            <Shield size={16} className="mt-0.5" />
            <span>{localError || authError}</span>
          </div>
        </HelperText>
      )}

      <AuthForm onSubmit={registerFormik.handleSubmit} className="mt-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            label="Full Name"
            name="fullName"
            placeholder="Enter your full name"
            value={registerFormik.values.fullName}
            onChange={registerFormik.handleChange}
            onBlur={registerFormik.handleBlur}
            error={registerFormik.errors.fullName}
            touched={registerFormik.touched.fullName}
            icon={User}
            required
          />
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
          <FormInput
            label="Phone Number"
            name="phone"
            placeholder="Enter your phone number"
            value={registerFormik.values.phone}
            onChange={registerFormik.handleChange}
            onBlur={registerFormik.handleBlur}
            error={registerFormik.errors.phone}
            touched={registerFormik.touched.phone}
            icon={Phone}
            required
          />
          <GenderSelector
            label="Gender"
            name="gender"
            value={registerFormik.values.gender}
            onChange={(value) => registerFormik.setFieldValue('gender', value)}
            error={registerFormik.errors.gender}
            touched={registerFormik.touched.gender}
            required
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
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
                placeholder="Create a password"
                value={registerFormik.values.password}
                onChange={registerFormik.handleChange}
                onBlur={registerFormik.handleBlur}
                disabled={loading}
                className={`
                  w-full pl-10 px-4 py-3 border border-slate-300 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-[#043730] focus:border-transparent
                  transition-all duration-200 disabled:bg-slate-100 disabled:cursor-not-allowed
                  text-[#043730] placeholder-[#6C707B]
                  ${registerFormik.errors.password && registerFormik.touched.password ? 'border-[#EE5B47] focus:ring-[#EE5B47]' : ''}
                `}
              />
            </div>

            {registerFormik.touched.password && registerFormik.errors.password && (
              <p className="mt-2 text-sm text-[#EE5B47]">{registerFormik.errors.password}</p>
            )}
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-semibold text-[#043730]">
                Confirm Password <span className="text-[#EE5B47]">*</span>
              </label>
              <button
                type="button"
                onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                className="text-sm text-[#6C707B] hover:text-[#043730] transition-colors"
              >
                {showPasswordConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6C707B] pointer-events-none">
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
                  focus:outline-none focus:ring-2 focus:ring-[#043730] focus:border-transparent
                  transition-all duration-200 disabled:bg-slate-100 disabled:cursor-not-allowed
                  text-[#043730] placeholder-[#6C707B]
                  ${registerFormik.errors.passwordConfirm && registerFormik.touched.passwordConfirm ? 'border-[#EE5B47] focus:ring-[#EE5B47]' : ''}
                `}
              />
            </div>

            {registerFormik.touched.passwordConfirm && registerFormik.errors.passwordConfirm && (
              <p className="mt-2 text-sm text-[#EE5B47]">{registerFormik.errors.passwordConfirm}</p>
            )}
          </div>
        </div>

        <PrimaryButton type="submit" disabled={loading || registerFormik.isSubmitting}>
          {loading || registerFormik.isSubmitting ? 'Creating account...' : 'Create Account'}
        </PrimaryButton>
      </AuthForm>

      <div className="mt-6 flex items-center justify-between text-sm text-[#6C707B]">
        <span>Already registered?</span>
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="font-semibold text-[#120091] hover:text-[#043730] transition-colors"
        >
          Sign in
        </button>
      </div>
    </AuthLayout>
  );
}
