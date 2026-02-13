/**
 * Validation utilities for FinBroker authentication
 */

// Email validation - must be official domain (not gmail, yahoo, etc.)
const PERSONAL_EMAIL_DOMAINS = [
  'gmail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'aol.com',
  'mail.com',
  'protonmail.com',
  'icloud.com',
];

export const validateEmail = (email) => {
  const errors = [];

  if (!email || email.trim() === '') {
    errors.push('Email is required');
    return errors;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.push('Invalid email format');
  }

  const domain = email.split('@')[1]?.toLowerCase();
  if (PERSONAL_EMAIL_DOMAINS.includes(domain)) {
    errors.push('Please use official bank domain email');
  }

  return errors;
};

// Strong password validation
// Requirements: Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
export const validatePassword = (password) => {
  const errors = [];

  if (!password) {
    errors.push('Password is required');
    return errors;
  }

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('Password must contain at least one special character (!@#$%^&*)');
  }

  return errors;
};

// Confirm password validation
export const validatePasswordMatch = (password, confirmPassword) => {
  if (password !== confirmPassword) {
    return ['Passwords do not match'];
  }
  return [];
};

// Bank name validation
export const validateBankName = (bankName) => {
  const errors = [];

  if (!bankName || bankName.trim() === '') {
    errors.push('Bank name is required');
    return errors;
  }

  if (bankName.trim().length < 3) {
    errors.push('Bank name must be at least 3 characters');
  }

  if (bankName.trim().length > 100) {
    errors.push('Bank name must not exceed 100 characters');
  }

  return errors;
};

// GST/Registration number validation (Indian format)
export const validateGSTNumber = (gstNumber) => {
  const errors = [];

  if (!gstNumber || gstNumber.trim() === '') {
    errors.push('GST/Registration number is required');
    return errors;
  }

  // Indian GST format: 15 digits
  // RBI License format: flexible, usually alphanumeric
  const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;

  if (!gstRegex.test(gstNumber.trim())) {
    // If not standard GST, just check it's not empty and reasonable length
    if (gstNumber.trim().length < 5 || gstNumber.trim().length > 50) {
      errors.push('Invalid GST/Registration number format');
    }
  }

  return errors;
};

// Bank license/RBI ID validation
export const validateLicenseId = (licenseId) => {
  const errors = [];

  if (!licenseId || licenseId.trim() === '') {
    errors.push('Bank license/RBI ID is required');
    return errors;
  }

  if (licenseId.trim().length < 5 || licenseId.trim().length > 50) {
    errors.push('Bank license/RBI ID must be between 5-50 characters');
  }

  return errors;
};

// OTP validation
export const validateOTP = (otp) => {
  const errors = [];

  if (!otp || otp.trim() === '') {
    errors.push('OTP is required');
    return errors;
  }

  if (!/^\d{6}$/.test(otp.trim())) {
    errors.push('OTP must be 6 digits');
  }

  return errors;
};

// Bank name uniqueness check (mock - would call API in production)
export const checkBankNameAvailability = async (bankName) => {
  // Mock implementation
  const existingBanks = ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak Bank'];
  return !existingBanks.some((bank) => bank.toLowerCase() === bankName.toLowerCase());
};

// Email uniqueness check (mock - would call API in production)
export const checkEmailAvailability = async (email) => {
  // Mock implementation - in real app, call backend
  const existingEmails = ['support@hdfcbank.com', 'admin@icicibank.com'];
  return !existingEmails.includes(email.toLowerCase());
};

// Real-time field validation
export const validateField = (fieldName, value, additionalData = {}) => {
  switch (fieldName) {
    case 'email':
      return validateEmail(value);
    case 'password':
      return validatePassword(value);
    case 'confirmPassword':
      return validatePasswordMatch(additionalData.password, value);
    case 'bankName':
      return validateBankName(value);
    case 'gstNumber':
      return validateGSTNumber(value);
    case 'licenseId':
      return validateLicenseId(value);
    case 'otp':
      return validateOTP(value);
    default:
      return [];
  }
};

// Get password strength level
export const getPasswordStrength = (password) => {
  let strength = 0;

  if (!password) return { level: 'weak', score: 0 };

  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;

  if (strength <= 2) return { level: 'weak', score: 25 };
  if (strength <= 3) return { level: 'fair', score: 50 };
  if (strength <= 4) return { level: 'good', score: 75 };
  return { level: 'strong', score: 100 };
};
