/**
 * Form Validation Utilities
 * Reusable validation functions for auth forms
 */

/**
 * Validate email format
 * @param {string} email
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validateEmail = (email) => {
  if (!email) {
    return { valid: false, error: 'Email is required' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Please enter a valid email address' };
  }

  return { valid: true, error: null };
};

/**
 * Validate password strength
 * Requirements:
 * - At least 8 characters
 * - Must contain uppercase letter
 * - Must contain lowercase letter
 * - Must contain digit
 * - Must contain special character (@, #, $, %, !, &, *)
 * 
 * @param {string} password
 * @returns {Object} { valid: boolean, strength: 'weak'|'medium'|'strong', requirements: Object, error: string|null }
 */
export const validatePassword = (password) => {
  const requirements = {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecial: /[@#$%!&*]/.test(password),
  };

  const metRequirements = Object.values(requirements).filter(Boolean).length;

  let strength;
  if (metRequirements <= 2) strength = 'weak';
  else if (metRequirements <= 3) strength = 'medium';
  else strength = 'strong';

  const valid = Object.values(requirements).every(Boolean);

  if (!password) {
    return {
      valid: false,
      strength: 'weak',
      requirements,
      error: 'Password is required',
    };
  }

  if (!valid) {
    return {
      valid: false,
      strength,
      requirements,
      error: 'Password does not meet requirements',
    };
  }

  return { valid: true, strength, requirements, error: null };
};

/**
 * Validate that two passwords match
 * @param {string} password
 * @param {string} passwordConfirm
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validatePasswordMatch = (password, passwordConfirm) => {
  if (!passwordConfirm) {
    return { valid: false, error: 'Please confirm your password' };
  }

  if (password !== passwordConfirm) {
    return { valid: false, error: 'Passwords do not match' };
  }

  return { valid: true, error: null };
};

/**
 * Validate full name
 * @param {string} fullName
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validateFullName = (fullName) => {
  if (!fullName) {
    return { valid: false, error: 'Full name is required' };
  }

  if (fullName.trim().length < 3) {
    return { valid: false, error: 'Full name must be at least 3 characters' };
  }

  if (!/^[a-zA-Z\s'-]+$/.test(fullName)) {
    return { valid: false, error: 'Full name can only contain letters, spaces, hyphens, and apostrophes' };
  }

  return { valid: true, error: null };
};

/**
 * Validate phone number
 * Accepts Indian format: +91 XXXXX XXXXX or variants
 * @param {string} phone
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validatePhone = (phone) => {
  if (!phone) {
    return { valid: false, error: 'Phone number is required' };
  }

  const phoneRegex = /^(\+91|0)?[6-9]\d{9}$/;
  const cleanedPhone = phone.replace(/[\s\-()]/g, '');

  if (!phoneRegex.test(cleanedPhone)) {
    return { valid: false, error: 'Please enter a valid phone number' };
  }

  return { valid: true, error: null };
};

/**
 * Validate gender selection
 * @param {string} gender
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validateGender = (gender) => {
  if (!gender) {
    return { valid: false, error: 'Please select your gender' };
  }

  if (!['Male', 'Female'].includes(gender)) {
    return { valid: false, error: 'Invalid gender selection' };
  }

  return { valid: true, error: null };
};

/**
 * Validate terms acceptance
 * @param {boolean} accepted
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validateTermsAccepted = (accepted) => {
  if (!accepted) {
    return { valid: false, error: 'You must accept Terms & Conditions to continue' };
  }

  return { valid: true, error: null };
};

/**
 * Calculate password strength as percentage (0-100)
 * @param {string} password
 * @returns {number} Strength percentage
 */
export const calculatePasswordStrength = (password) => {
  if (!password) return 0;

  const validation = validatePassword(password);
  const { requirements } = validation;

  const metRequirements = Object.values(requirements).filter(Boolean).length;
  return Math.round((metRequirements / Object.keys(requirements).length) * 100);
};

/**
 * Get password strength color
 * @param {string} password
 * @returns {string} Color class for Tailwind CSS
 */
export const getPasswordStrengthColor = (password) => {
  const strength = calculatePasswordStrength(password);

  if (strength <= 33) return 'bg-red-500';
  if (strength <= 66) return 'bg-yellow-500';
  return 'bg-green-500';
};

/**
 * Validate entire login form
 * @param {Object} formData { email, password }
 * @returns {Object} { valid: boolean, errors: Object }
 */
export const validateLoginForm = (formData) => {
  const errors = {};

  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.valid) errors.email = emailValidation.error;

  if (!formData.password) {
    errors.password = 'Password is required';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate entire registration form
 * @param {Object} formData
 * @returns {Object} { valid: boolean, errors: Object }
 */
export const validateRegistrationForm = (formData) => {
  const errors = {};

  const fullNameValidation = validateFullName(formData.fullName);
  if (!fullNameValidation.valid) errors.fullName = fullNameValidation.error;

  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.valid) errors.email = emailValidation.error;

  const phoneValidation = validatePhone(formData.phone);
  if (!phoneValidation.valid) errors.phone = phoneValidation.error;

  const genderValidation = validateGender(formData.gender);
  if (!genderValidation.valid) errors.gender = genderValidation.error;

  const passwordValidation = validatePassword(formData.password);
  if (!passwordValidation.valid) errors.password = passwordValidation.error;

  const passwordMatchValidation = validatePasswordMatch(
    formData.password,
    formData.passwordConfirm
  );
  if (!passwordMatchValidation.valid) errors.passwordConfirm = passwordMatchValidation.error;

  const termsValidation = validateTermsAccepted(formData.termsAccepted);
  if (!termsValidation.valid) errors.termsAccepted = termsValidation.error;

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

export default {
  validateEmail,
  validatePassword,
  validatePasswordMatch,
  validateFullName,
  validatePhone,
  validateGender,
  validateTermsAccepted,
  calculatePasswordStrength,
  getPasswordStrengthColor,
  validateLoginForm,
  validateRegistrationForm,
};
