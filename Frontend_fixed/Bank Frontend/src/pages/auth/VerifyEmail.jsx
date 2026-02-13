import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockAuthService, MOCK_OTP } from '../../data/authDummyData';
import { validateOTP } from '../../utils/validation';

const VerifyEmail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyOTP, bankData } = useAuth();

  const { email, bankName, isNewRegistration } = location.state || {};

  const [otp, setOtp] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [resendCountdown, setResendCountdown] = useState(0);
  const [otpSent, setOtpSent] = useState(true);

  // Countdown timer for resend
  useEffect(() => {
    let interval;
    if (resendCountdown > 0) {
      interval = setInterval(() => {
        setResendCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendCountdown]);

  const handleOtpChange = (e) => {
    const value = e.target.value;
    // Only allow digits
    if (/^\d{0,6}$/.test(value)) {
      setOtp(value);
      if (errors.otp) {
        setErrors((prev) => ({ ...prev, otp: null }));
      }
    }
  };

  const validateForm = () => {
    const otpErrors = validateOTP(otp);
    if (otpErrors.length > 0) {
      setErrors({ otp: otpErrors[0] });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setApiError(null);

    try {
      const response = await mockAuthService.verifyOTP(email || bankData?.email, otp);

      if (!response.success) {
        setApiError(response.error.message);
        return;
      }

      setSuccessMessage('Email verified successfully!');
      setOtp('');

      // Redirect based on context
      setTimeout(() => {
        if (isNewRegistration) {
          navigate('/auth/login', {
            state: { message: 'Registration complete! Please log in.' },
          });
        } else {
          navigate('/dashboard');
        }
      }, 1500);
    } catch (error) {
      setApiError('An error occurred. Please try again.');
      console.error('Verification error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOTP = async () => {
    setIsSubmitting(true);
    setApiError(null);

    try {
      const response = await mockAuthService.sendOTP(email || bankData?.email);

      if (!response.success) {
        setApiError(response.error.message);
        return;
      }

      setSuccessMessage('OTP sent to your email. Check your inbox.');
      setResendCountdown(60);
      setOtp('');

      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (error) {
      setApiError('Failed to resend OTP. Please try again.');
      console.error('Resend error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Redirect if no email provided
  if (!email && !bankData?.email) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Verification Required</h2>
          <p className="text-gray-600 mb-6">No email address provided. Please start registration again.</p>
          <button
            onClick={() => navigate('/auth/login')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const displayEmail = email || bankData?.email;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white">Verify Your Email</h1>
          <p className="text-blue-100 text-sm mt-1">One-time password verification</p>
        </div>

        {/* Content */}
        <div className="px-6 py-8">
          {/* Success Message */}
          {successMessage && (
            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-green-600 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <p className="text-green-700 font-medium">{successMessage}</p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {apiError && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-red-600 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                <p className="text-red-700 font-medium">{apiError}</p>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="mb-6 text-center">
            <p className="text-gray-700 mb-1">
              We've sent a 6-digit verification code to:
            </p>
            <p className="text-lg font-semibold text-gray-900 break-all">{displayEmail}</p>
            <p className="text-sm text-gray-600 mt-2">
              {isNewRegistration
                ? 'Enter the code below to complete your registration.'
                : 'Enter the code below to verify your email.'}
            </p>
          </div>

          {/* OTP Input Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* OTP Input */}
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
                Verification Code
              </label>
              <input
                id="otp"
                name="otp"
                type="text"
                inputMode="numeric"
                maxLength="6"
                value={otp}
                onChange={handleOtpChange}
                placeholder="000000"
                disabled={isSubmitting}
                className={`w-full px-4 py-3 text-center text-2xl tracking-widest border-2 rounded-lg font-mono font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                  errors.otp ? 'border-red-500 bg-red-50' : 'border-gray-300'
                } ${isSubmitting ? 'bg-gray-50 cursor-not-allowed' : ''}`}
              />
              {errors.otp && <p className="mt-1 text-sm text-red-600">{errors.otp}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || otp.length !== 6}
              className={`w-full py-2 px-4 rounded-lg font-semibold text-white transition-all duration-200 ${
                isSubmitting || otp.length !== 6
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-95'
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <svg className="w-5 h-5 animate-spin mr-2" fill="none" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Verifying...
                </div>
              ) : (
                'Verify Email'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Didn't receive code?</span>
            </div>
          </div>

          {/* Resend OTP */}
          <div className="text-center">
            {resendCountdown > 0 ? (
              <p className="text-sm text-gray-600">
                Resend OTP in{' '}
                <span className="font-bold text-blue-600">
                  {resendCountdown}s
                </span>
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={isSubmitting}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 disabled:text-gray-400"
              >
                Resend OTP
              </button>
            )}
          </div>
        </div>

        {/* Footer - Demo Info */}
        <div className="bg-blue-50 px-6 py-4 border-t border-gray-100">
          <p className="text-xs text-center text-gray-600">
            <span className="font-semibold">Demo OTP:</span> {MOCK_OTP}
          </p>
        </div>
      </div>

      {/* Back to Login Link */}
      <div className="mt-6 text-center">
        <button
          onClick={() => navigate('/auth/login')}
          className="text-sm text-gray-600 hover:text-gray-900 font-medium"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default VerifyEmail;
