import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../../../components/layout/AuthLayout';
import AuthHeader from '../components/AuthHeader';
import OTPInput from '../components/OTPInput';
import PrimaryButton from '../../../components/ui/Button';
import HelperText from '../components/HelperText';
import AuthSecurityPanel from '../components/AuthSecurityPanel';
import { mockSendOtp, mockVerifyOtp } from '../authService';
import { useAuth } from '../../../hooks/useAuth';

export default function OTPVerify({ onAuthSuccess }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { startSession } = useAuth();
  const [otpValue, setOtpValue] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const isDev = import.meta.env.DEV;

  const pendingUser = location.state?.pendingUser;

  useEffect(() => {
    if (!pendingUser) {
      navigate('/login');
    }
  }, [navigate, pendingUser]);

  const handleVerify = async () => {
    setError('');
    try {
      setLoading(true);
      await mockVerifyOtp(otpValue);
      if (!pendingUser) {
        throw new Error('Session expired. Please sign in again.');
      }
      startSession(pendingUser, { rememberMe: false });
      if (onAuthSuccess) onAuthSuccess();
      const redirectTo = location.state?.redirectTo || '/dashboard';
      const redirectState = location.state?.serviceId
        ? { serviceId: location.state.serviceId }
        : undefined;
      navigate(redirectTo, { state: redirectState });
    } catch (err) {
      setError(err.message || 'OTP verification failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResendMessage('');
    try {
      setLoading(true);
      await mockSendOtp();
      setResendMessage('A new OTP has been sent to your registered mobile number.');
    } catch (err) {
      setError(err.message || 'Unable to resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout visual={<AuthSecurityPanel />}>
      <AuthHeader
        eyebrow="OTP Verification"
        title="Enter the 6-digit code"
        subtitle="We sent a verification code to your registered mobile number."
      />

      {isDev && (
        <HelperText tone="info" className="mt-3">
          Demo OTP: 123456
        </HelperText>
      )}

      {error && <HelperText tone="danger" className="mt-4">{error}</HelperText>}
      {resendMessage && <HelperText tone="success" className="mt-4">{resendMessage}</HelperText>}
      {!pendingUser && (
        <HelperText tone="danger" className="mt-4">
          Session expired. Please return to login.
        </HelperText>
      )}

      <div className="mt-6 space-y-6">
        <OTPInput value={otpValue} onChange={setOtpValue} />
        <PrimaryButton type="button" onClick={handleVerify} disabled={loading || !pendingUser}>
          {loading ? 'Verifying...' : 'Verify & Continue'}
        </PrimaryButton>
        <div className="flex items-center justify-between text-sm text-[#6C707B]">
          <button
            type="button"
            className="font-semibold text-[#120091]"
            onClick={handleResend}
          >
            Resend OTP (mock)
          </button>
          <button
            type="button"
            className="font-semibold text-[#043730]"
            onClick={() => navigate('/login')}
          >
            Back to login
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}
