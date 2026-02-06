/**
 * Validation Utilities
 * Helper functions for data validation
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number (Indian format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid
 */
export const isValidPhone = (phone) => {
  const phoneRegex = /^[+]?[0-9]{10,15}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ''));
};

/**
 * Validate CIBIL score
 * @param {number} score - CIBIL score
 * @returns {boolean} True if valid (300-900)
 */
export const isValidCibilScore = (score) => {
  return score >= 300 && score <= 900;
};

/**
 * Validate interest rate
 * @param {number} rate - Interest rate
 * @returns {boolean} True if valid (0-100)
 */
export const isValidInterestRate = (rate) => {
  return rate >= 0 && rate <= 100;
};

/**
 * Check if date is in past
 * @param {Date|string} date - Date to check
 * @returns {boolean} True if in past
 */
export const isDateInPast = (date) => {
  return new Date(date) < new Date();
};

/**
 * Check if date is in future
 * @param {Date|string} date - Date to check
 * @returns {boolean} True if in future
 */
export const isDateInFuture = (date) => {
  return new Date(date) > new Date();
};

/**
 * Validate object has required fields
 * @param {Object} obj - Object to validate
 * @param {Array} requiredFields - Array of required field names
 * @returns {boolean} True if all fields present
 */
export const hasRequiredFields = (obj, requiredFields) => {
  return requiredFields.every(field => obj[field] !== undefined && obj[field] !== null);
};

export default {
  isValidEmail,
  isValidPhone,
  isValidCibilScore,
  isValidInterestRate,
  isDateInPast,
  isDateInFuture,
  hasRequiredFields
};
