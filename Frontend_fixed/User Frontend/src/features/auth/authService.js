const MOCK_OTP = '123456';

export const mockLogin = async ({ email, password }) => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  if (!email || !password) {
    throw new Error('Email and password are required.');
  }
  return { id: 'demo-user', email, fullName: 'FinBroker Client', role: 'USER' };
};

export const mockSendOtp = async () => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return { success: true, otp: MOCK_OTP };
};

export const mockVerifyOtp = async (otp) => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  if (otp !== MOCK_OTP) {
    throw new Error('Invalid OTP.');
  }
  return { success: true };
};

export const mockRegister = async (payload) => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (!payload?.email) {
    throw new Error('Email is required.');
  }
  return { success: true };
};
