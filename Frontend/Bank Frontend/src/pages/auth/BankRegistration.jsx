import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockAuthService } from '../../data/authDummyData';
import {
  validateEmail,
  validatePassword,
  validatePasswordMatch,
  validateBankName,
  validateLicenseId,
  getPasswordStrength,
  checkBankNameAvailability,
  checkEmailAvailability,
} from '../../utils/validation';

const BankRegistration = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Step 1: Bank Details
  const [step1Data, setStep1Data] = useState({
    bankName: '',
    email: '',
    licenseId: '',
    errors: {},
  });

  // Step 2: Security
  const [step2Data, setStep2Data] = useState({
    password: '',
    confirmPassword: '',
    showPassword: false,
    showConfirmPassword: false,
    passwordStrength: { level: 'weak', score: 0 },
    errors: {},
  });

  // Save draft functionality
  const saveDraft = () => {
    const draft = {
      currentStep,
      step1Data,
      step2Data,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem('finbroker-registration-draft', JSON.stringify(draft));
    setSuccessMessage('Draft saved. You can continue later.');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  // Load draft
  const loadDraft = () => {
    const draft = localStorage.getItem('finbroker-registration-draft');
    if (draft) {
      const parsed = JSON.parse(draft);
      setCurrentStep(parsed.currentStep);
      setStep1Data(parsed.step1Data);
      setStep2Data(parsed.step2Data);
      setSuccessMessage('Draft loaded successfully.');
      setTimeout(() => setSuccessMessage(null), 3000);
    }
  };

  // ===== STEP 1: BANK DETAILS =====
  const validateStep1 = async () => {
    const errors = {};

    const bankNameErrors = validateBankName(step1Data.bankName);
    if (bankNameErrors.length > 0) {
      errors.bankName = bankNameErrors[0];
    }

    const emailErrors = validateEmail(step1Data.email);
    if (emailErrors.length > 0) {
      errors.email = emailErrors[0];
    }

    const licenseErrors = validateLicenseId(step1Data.licenseId);
    if (licenseErrors.length > 0) {
      errors.licenseId = licenseErrors[0];
    }

    // Check availability (simulated)
    if (!errors.bankName) {
      const nameAvailable = await checkBankNameAvailability(step1Data.bankName);
      if (!nameAvailable) {
        errors.bankName = 'This bank name is already registered';
      }
    }

    if (!errors.email) {
      const emailAvailable = await checkEmailAvailability(step1Data.email);
      if (!emailAvailable) {
        errors.email = 'This email is already registered';
      }
    }

    setStep1Data((prev) => ({ ...prev, errors }));
    return Object.keys(errors).length === 0;
  };

  const handleStep1Change = (e) => {
    const { name, value } = e.target;
    setStep1Data((prev) => ({
      ...prev,
      [name]: value,
      errors: { ...prev.errors, [name]: null },
    }));
  };

  // ===== STEP 2: SECURITY =====
  const validateStep2 = () => {
    const errors = {};

    const passwordErrors = validatePassword(step2Data.password);
    if (passwordErrors.length > 0) {
      errors.password = passwordErrors[0];
    }

    const matchErrors = validatePasswordMatch(step2Data.password, step2Data.confirmPassword);
    if (matchErrors.length > 0) {
      errors.confirmPassword = matchErrors[0];
    }

    setStep2Data((prev) => ({ ...prev, errors }));
    return Object.keys(errors).length === 0;
  };

  const handleStep2Change = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;

    setStep2Data((prev) => {
      const updated = {
        ...prev,
        [name]: newValue,
        errors: { ...prev.errors, [name]: null },
      };

      // Update password strength when password changes
      if (name === 'password') {
        updated.passwordStrength = getPasswordStrength(value);
      }

      return updated;
    });
  };

  const handleSubmit = async () => {
    // Validate all fields
    const isStep1Valid = await validateStep1();
    const isStep2Valid = validateStep2();

    if (!isStep1Valid || !isStep2Valid) {
      // If validation fails, errors are already set in state
      return;
    }

    setIsSubmitting(true);
    setApiError(null);

    try {
      const response = await mockAuthService.register({
        bankName: step1Data.bankName,
        email: step1Data.email,
        password: step2Data.password,
        licenseId: step1Data.licenseId,
        gstNumber: '',
        logo: null,
      });

      if (!response.success) {
        setApiError(response.error.message);
        return;
      }

      // Registration successful
      const registerResult = register({
        ...response.data,
        bankName: step1Data.bankName,
        email: step1Data.email,
        logo: null,
      });

      if (registerResult.success) {
        // Clear draft
        localStorage.removeItem('finbroker-registration-draft');

        // Redirect to verification
        navigate('/auth/verify-email', {
          state: {
            email: step1Data.email,
            bankName: step1Data.bankName,
            isNewRegistration: true,
          },
        });
      }
    } catch (error) {
      setApiError('An error occurred. Please try again.');
      console.error('Registration error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">FinBroker</h1>
          <p className="text-gray-600">Bank Registration</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Alerts */}
          {apiError && (
            <div className="p-4 bg-red-50 border-b border-red-200">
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

          {successMessage && (
            <div className="p-4 bg-green-50 border-b border-green-200">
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

          <div className="p-8 space-y-8">
            {/* BANK DETAILS SECTION */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 border-b pb-2">Bank Details</h2>

              <div className="space-y-6">
                <div>
                  <label htmlFor="bankName" className="block text-sm font-medium text-gray-700 mb-2">
                    Bank Name (Legal) <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="bankName"
                    name="bankName"
                    type="text"
                    value={step1Data.bankName}
                    onChange={handleStep1Change}
                    placeholder="e.g., HDFC Bank Limited"
                    maxLength="100"
                    className={`w-full px-4 py-2 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                      step1Data.errors.bankName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {step1Data.errors.bankName && (
                    <p className="mt-1 text-sm text-red-600">{step1Data.errors.bankName}</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">{step1Data.bankName.length}/100</p>
                </div>

                <div>
                  <label htmlFor="licenseId" className="block text-sm font-medium text-gray-700 mb-2">
                    License Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="licenseId"
                    name="licenseId"
                    type="text"
                    value={step1Data.licenseId}
                    onChange={handleStep1Change}
                    placeholder="e.g., RBI-HDFC-2024-001"
                    maxLength="50"
                    className={`w-full px-4 py-2 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                      step1Data.errors.licenseId ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {step1Data.errors.licenseId && (
                    <p className="mt-1 text-sm text-red-600">{step1Data.errors.licenseId}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Official Contact Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={step1Data.email}
                    onChange={handleStep1Change}
                    placeholder="support@yourbank.com"
                    className={`w-full px-4 py-2 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                      step1Data.errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {step1Data.errors.email && (
                    <p className="mt-1 text-sm text-red-600">{step1Data.errors.email}</p>
                  )}
                  <p className="mt-1 text-xs text-gray-600">Must use your official bank domain</p>
                </div>
              </div>
            </div>

            {/* SECURITY SECTION */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 border-b pb-2">Security</h2>

              <div className="space-y-6">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative mb-2">
                    <input
                      id="password"
                      name="password"
                      type={step2Data.showPassword ? 'text' : 'password'}
                      value={step2Data.password}
                      onChange={handleStep2Change}
                      placeholder="Create a strong password"
                      className={`w-full px-4 py-2 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                        step2Data.errors.password ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setStep2Data((prev) => ({
                          ...prev,
                          showPassword: !prev.showPassword,
                        }))
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                      {step2Data.showPassword ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                          <path
                            fillRule="evenodd"
                            d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </button>
                  </div>

                  {step2Data.password && (
                    <div className="mb-2">
                       <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">Password Strength:</span>
                        <span
                          className={`text-xs font-semibold ${
                            step2Data.passwordStrength.level === 'weak'
                              ? 'text-red-600'
                              : step2Data.passwordStrength.level === 'fair'
                                ? 'text-yellow-600'
                                : step2Data.passwordStrength.level === 'good'
                                  ? 'text-blue-600'
                                  : 'text-green-600'
                          }`}
                        >
                          {step2Data.passwordStrength.level.toUpperCase()}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            step2Data.passwordStrength.level === 'weak'
                              ? 'w-1/4 bg-red-500'
                              : step2Data.passwordStrength.level === 'fair'
                                ? 'w-1/2 bg-yellow-500'
                                : step2Data.passwordStrength.level === 'good'
                                  ? 'w-3/4 bg-blue-500'
                                  : 'w-full bg-green-500'
                          }`}
                        />
                      </div>
                    </div>
                  )}
                  
                  {step2Data.errors.password && (
                    <p className="mt-1 text-sm text-red-600">{step2Data.errors.password}</p>
                  )}
                 
                   <p className="mt-2 text-xs text-gray-600">
                    Must contain: 8+ chars, uppercase, lowercase, number, special character
                  </p>
                </div>

                <div>
                   <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                     <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={step2Data.showConfirmPassword ? 'text' : 'password'}
                      value={step2Data.confirmPassword}
                      onChange={handleStep2Change}
                      placeholder="Re-enter your password"
                      className={`w-full px-4 py-2 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                        step2Data.errors.confirmPassword ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    />
                     <button
                      type="button"
                      onClick={() =>
                        setStep2Data((prev) => ({
                          ...prev,
                          showConfirmPassword: !prev.showConfirmPassword,
                        }))
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                      {step2Data.showConfirmPassword ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                          <path
                            fillRule="evenodd"
                            d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                  {step2Data.errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">{step2Data.errors.confirmPassword}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 flex items-center justify-between">
            <button
               onClick={saveDraft}
               className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Save Draft
            </button>
            
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
               className={`px-8 py-2.5 rounded-lg font-bold text-white shadow-md transition-all transform hover:scale-[1.02] ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'
              }`}
            >
              {isSubmitting ? 'Registering...' : 'Register Bank'}
            </button>
          </div>
        </div>

        {/* Helper Text */}
        <div className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <a href="/auth/login" className="text-blue-600 hover:underline font-semibold">
            Sign in here
          </a>
        </div>
      </div>
    </div>
  );
};

export default BankRegistration;
