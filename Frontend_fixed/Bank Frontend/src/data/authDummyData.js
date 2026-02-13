/**
 * Mock authentication data for FinBroker
 * This will be replaced with real API calls in production
 */

// Mock registered banks for login validation
export const mockBanks = [
  {
    id: 'bank-001',
    bankName: 'HDFC Bank Limited',
    email: 'support@hdfcbank.com',
    password: 'BankPass@123', // Mock password
    logo: 'https://via.placeholder.com/200x100?text=HDFC+Bank',
    status: 'VERIFIED',
    registeredAt: '2025-01-15T10:00:00Z',
    gstNumber: '27AABCU1234G1Z0',
    licenseId: 'RBI-HDFC-2024-001',
  },
  {
    id: 'bank-002',
    bankName: 'ICICI Bank Limited',
    email: 'admin@icicibank.com',
    password: 'IciciPass@123',
    logo: 'https://via.placeholder.com/200x100?text=ICICI+Bank',
    status: 'VERIFIED',
    registeredAt: '2025-01-14T09:30:00Z',
    gstNumber: '27AABCI1234G1Z0',
    licenseId: 'RBI-ICICI-2024-002',
  },
  {
    id: 'bank-003',
    bankName: 'Axis Bank Limited',
    email: 'corporate@axisbank.com',
    password: 'AxisPass@123',
    logo: 'https://via.placeholder.com/200x100?text=Axis+Bank',
    status: 'VERIFIED',
    registeredAt: '2025-01-13T14:20:00Z',
    gstNumber: '27AABCX1234G1Z0',
    licenseId: 'RBI-AXIS-2024-003',
  },
  {
    id: 'bank-004',
    bankName: 'Kotak Mahindra Bank',
    email: 'support@kotak.com',
    password: 'KotakPass@123',
    logo: 'https://via.placeholder.com/200x100?text=Kotak+Bank',
    status: 'VERIFIED',
    registeredAt: '2025-01-12T11:45:00Z',
    gstNumber: '27AABCK1234G1Z0',
    licenseId: 'RBI-KOTAK-2024-004',
  },
  {
    id: 'bank-005',
    bankName: 'Yes Bank Limited',
    email: 'hello@yesbank.in',
    password: 'YesPass@123',
    logo: 'https://via.placeholder.com/200x100?text=Yes+Bank',
    status: 'VERIFIED',
    registeredAt: '2025-01-11T16:00:00Z',
    gstNumber: '27AABCY1234G1Z0',
    licenseId: 'RBI-YES-2024-005',
  },
  {
    id: 'bank-006',
    bankName: 'Federal Bank',
    email: 'corporate@federalbank.co.in',
    password: 'FedPass@123',
    logo: 'https://via.placeholder.com/200x100?text=Federal+Bank',
    status: 'REGISTERED_PENDING_VERIFICATION',
    registeredAt: '2025-02-04T10:00:00Z',
    gstNumber: '27AABCF1234G1Z0',
    licenseId: 'RBI-FEDERAL-2024-006',
  },
  {
    id: 'bank-007',
    bankName: 'IDBI Bank',
    email: 'support@idbi.com',
    password: 'IdbiPass@123',
    logo: 'https://via.placeholder.com/200x100?text=IDBI+Bank',
    status: 'SUSPENDED',
    registeredAt: '2025-01-10T09:15:00Z',
    gstNumber: '27AABCI1234G1Z0',
    licenseId: 'RBI-IDBI-2024-007',
  },
];

// Mock OTP for testing
export const MOCK_OTP = '123456';

// API error scenarios for testing
export const mockApiErrors = {
  INVALID_CREDENTIALS: {
    code: 'INVALID_CREDENTIALS',
    message: 'Invalid email or password',
    status: 401,
  },
  ACCOUNT_NOT_VERIFIED: {
    code: 'ACCOUNT_NOT_VERIFIED',
    message: 'Your account is pending email verification. Please check your email.',
    status: 403,
  },
  ACCOUNT_SUSPENDED: {
    code: 'ACCOUNT_SUSPENDED',
    message: 'Your account has been suspended. Contact support.',
    status: 403,
  },
  EMAIL_ALREADY_EXISTS: {
    code: 'EMAIL_ALREADY_EXISTS',
    message: 'This email is already registered',
    status: 409,
  },
  BANK_NAME_EXISTS: {
    code: 'BANK_NAME_EXISTS',
    message: 'This bank name is already registered',
    status: 409,
  },
  INVALID_OTP: {
    code: 'INVALID_OTP',
    message: 'Invalid OTP. Please try again.',
    status: 400,
  },
  OTP_EXPIRED: {
    code: 'OTP_EXPIRED',
    message: 'OTP has expired. Request a new one.',
    status: 410,
  },
  RATE_LIMIT_EXCEEDED: {
    code: 'RATE_LIMIT_EXCEEDED',
    message: 'Too many login attempts. Try again in 15 minutes.',
    status: 429,
  },
  INTERNAL_SERVER_ERROR: {
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Something went wrong. Please try again later.',
    status: 500,
  },
};

// Mock API service with realistic delays
export const mockAuthService = {
  /**
   * Mock login API call
   * Test credentials: Any from mockBanks array
   */
  login: async (email, password) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const bank = mockBanks.find((b) => b.email.toLowerCase() === email.toLowerCase());

    if (!bank) {
      return {
        success: false,
        error: mockApiErrors.INVALID_CREDENTIALS,
      };
    }

    if (bank.password !== password) {
      return {
        success: false,
        error: mockApiErrors.INVALID_CREDENTIALS,
      };
    }

    if (bank.status === 'REGISTERED_PENDING_VERIFICATION') {
      return {
        success: false,
        error: mockApiErrors.ACCOUNT_NOT_VERIFIED,
      };
    }

    if (bank.status === 'SUSPENDED') {
      return {
        success: false,
        error: mockApiErrors.ACCOUNT_SUSPENDED,
      };
    }

    // Success response with JWT token
    const token = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJiYW5rSWQiOiIke2JhbmsuaWR9IiwiZW1haWwiOiIke2JhbmsuZW1haWx9IiwiaWF0IjogJHtEYXRlLm5vdygpfSwgImV4cCI6ICR7RGF0ZS5ub3coKSArIDMwKjYwKjEwMDB9fQ.signature`;

    return {
      success: true,
      data: {
        token,
        bank: {
          id: bank.id,
          bankName: bank.bankName,
          email: bank.email,
          logo: bank.logo,
          status: bank.status,
          registeredAt: bank.registeredAt,
        },
      },
    };
  },

  /**
   * Mock registration API call
   */
  register: async (registrationData) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check if email exists
    const emailExists = mockBanks.some(
      (b) => b.email.toLowerCase() === registrationData.email.toLowerCase(),
    );
    if (emailExists) {
      return {
        success: false,
        error: mockApiErrors.EMAIL_ALREADY_EXISTS,
      };
    }

    // Check if bank name exists
    const bankNameExists = mockBanks.some(
      (b) => b.bankName.toLowerCase() === registrationData.bankName.toLowerCase(),
    );
    if (bankNameExists) {
      return {
        success: false,
        error: mockApiErrors.BANK_NAME_EXISTS,
      };
    }

    // Simulate successful registration
    return {
      success: true,
      data: {
        bankId: `bank-${Date.now()}`,
        email: registrationData.email,
        bankName: registrationData.bankName,
        message: 'Registration successful. Check your email for verification link.',
        status: 'REGISTERED_PENDING_VERIFICATION',
      },
    };
  },

  /**
   * Mock OTP send API
   */
  sendOTP: async (email) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const bankExists = mockBanks.some((b) => b.email.toLowerCase() === email.toLowerCase());

    if (!bankExists && !email.includes('@')) {
      return {
        success: false,
        error: mockApiErrors.INVALID_CREDENTIALS,
      };
    }

    return {
      success: true,
      data: {
        message: 'OTP sent to your registered email',
        expiresIn: 300, // 5 minutes
        // In mock mode, log to console for testing
      },
    };
  },

  /**
   * Mock OTP verification API
   */
  verifyOTP: async (email, otp) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    if (otp !== MOCK_OTP) {
      return {
        success: false,
        error: mockApiErrors.INVALID_OTP,
      };
    }

    return {
      success: true,
      data: {
        message: 'Email verified successfully',
        verified: true,
      },
    };
  },

  /**
   * Mock forgot password API
   */
  forgotPassword: async (email) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const bankExists = mockBanks.some((b) => b.email.toLowerCase() === email.toLowerCase());

    if (!bankExists) {
      // Don't reveal whether email exists for security
      return {
        success: true,
        data: {
          message: 'If this email is registered, you will receive password reset link',
        },
      };
    }

    return {
      success: true,
      data: {
        message: 'Password reset link sent to your email',
      },
    };
  },

  /**
   * Mock reset password API
   */
  resetPassword: async (token, newPassword) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock token validation
    if (!token || token.length < 10) {
      return {
        success: false,
        error: {
          code: 'INVALID_TOKEN',
          message: 'Password reset link has expired',
        },
      };
    }

    return {
      success: true,
      data: {
        message: 'Password updated successfully',
      },
    };
  },
};

// Helper to get mock bank for development
export const getMockBankByEmail = (email) => {
  return mockBanks.find((b) => b.email.toLowerCase() === email.toLowerCase());
};

// Helper to check bank status
export const getBankStatus = (bankId) => {
  const bank = mockBanks.find((b) => b.id === bankId);
  return bank?.status || null;
};
