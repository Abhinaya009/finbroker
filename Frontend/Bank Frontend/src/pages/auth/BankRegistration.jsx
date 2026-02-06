import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockAuthService } from '../../data/authDummyData';
import {
  validateEmail,
  validatePassword,
  validatePasswordMatch,
  validateBankName,
  validateGSTNumber,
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

  // Step 3: Documents & Compliance
  const [step3Data, setStep3Data] = useState({
    licenseId: '',
    gstNumber: '',
    logoFile: null,
    logoPreview: null,
    licenseFile: null,
    gstFile: null,
    errors: {},
  });

  // Save draft functionality
  const saveDraft = () => {
    const draft = {
      currentStep,
      step1Data,
      step2Data,
      step3Data,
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
      setStep3Data(parsed.step3Data);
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

  const handleStep1Next = async () => {
    const isValid = await validateStep1();
    if (isValid) {
      setCurrentStep(2);
      setApiError(null);
    }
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

  const handleStep2Next = () => {
    const isValid = validateStep2();
    if (isValid) {
      setCurrentStep(3);
      setApiError(null);
    }
  };

  // ===== STEP 3: DOCUMENTS =====
  const validateStep3 = () => {
    const errors = {};

    const licenseErrors = validateLicenseId(step3Data.licenseId);
    if (licenseErrors.length > 0) {
      errors.licenseId = licenseErrors[0];
    }

    const gstErrors = validateGSTNumber(step3Data.gstNumber);
    if (gstErrors.length > 0) {
      errors.gstNumber = gstErrors[0];
    }

    if (!step3Data.logoFile) {
      errors.logo = 'Bank logo is required';
    }

    setStep3Data((prev) => ({ ...prev, errors }));
    return Object.keys(errors).length === 0;
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];

    if (file) {
      setStep3Data((prev) => ({
        ...prev,
        [name]: file,
        errors: { ...prev.errors, [name]: null },
      }));

      // Generate preview for logo
      if (name === 'logoFile') {
        const reader = new FileReader();
        reader.onloadend = () => {
          setStep3Data((prev) => ({
            ...prev,
            logoPreview: reader.result,
          }));
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleStep3Change = (e) => {
    const { name, value } = e.target;
    setStep3Data((prev) => ({
      ...prev,
      [name]: value,
      errors: { ...prev.errors, [name]: null },
    }));
  };

  const handleSubmit = async () => {
    const isValid = validateStep3();
    if (!isValid) return;

    setIsSubmitting(true);
    setApiError(null);

    try {
      const response = await mockAuthService.register({
        bankName: step1Data.bankName,
        email: step1Data.email,
        password: step2Data.password,
        licenseId: step3Data.licenseId,
        gstNumber: step3Data.gstNumber,
        logo: step3Data.logoPreview,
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
        logo: step3Data.logoPreview,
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
          <p className="text-gray-600">One platform. Every bank.</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-all ${
                    step < currentStep
                      ? 'bg-green-500 text-white'
                      : step === currentStep
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {step < currentStep ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    step
                  )}
                </div>
                {step < 3 && (
                  <div
                    className={`w-16 h-1 mx-2 transition-all ${
                      step < currentStep ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>Bank Details</span>
            <span>Security</span>
            <span>Documents</span>
          </div>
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

          <div className="p-8">
            {/* STEP 1: BANK DETAILS */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Bank Details</h2>

                {/* Bank Name */}
                <div>
                  <label htmlFor="bankName" className="block text-sm font-medium text-gray-700 mb-2">
                    Bank Name (Legal)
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

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Official Bank Email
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
            )}

            {/* STEP 2: SECURITY */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Set Your Password</h2>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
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

                  {/* Password Strength Indicator */}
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

                {/* Confirm Password */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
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
            )}

            {/* STEP 3: DOCUMENTS */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Documentation & Compliance</h2>

                {/* Bank Logo */}
                <div>
                  <label htmlFor="logo" className="block text-sm font-medium text-gray-700 mb-2">
                    Bank Logo
                  </label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-center w-full">
                      <label
                        htmlFor="logoFile"
                        className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                          step3Data.errors.logo
                            ? 'border-red-300 bg-red-50 hover:bg-red-100'
                            : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg
                            className="w-8 h-8 text-gray-400 mb-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                          <p className="text-sm text-gray-700">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                          </p>
                          <p className="text-xs text-gray-600">PNG, JPG, GIF up to 5MB</p>
                        </div>
                        <input
                          id="logoFile"
                          name="logoFile"
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {step3Data.logoPreview && (
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-300">
                        <img
                          src={step3Data.logoPreview}
                          alt="Bank logo preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                  {step3Data.errors.logo && (
                    <p className="mt-1 text-sm text-red-600">{step3Data.errors.logo}</p>
                  )}
                </div>

                {/* RBI License ID */}
                <div>
                  <label htmlFor="licenseId" className="block text-sm font-medium text-gray-700 mb-2">
                    Bank License / RBI ID
                  </label>
                  <input
                    id="licenseId"
                    name="licenseId"
                    type="text"
                    value={step3Data.licenseId}
                    onChange={handleStep3Change}
                    placeholder="e.g., RBI-HDFC-2024-001"
                    className={`w-full px-4 py-2 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                      step3Data.errors.licenseId ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {step3Data.errors.licenseId && (
                    <p className="mt-1 text-sm text-red-600">{step3Data.errors.licenseId}</p>
                  )}
                </div>

                {/* GST Number */}
                <div>
                  <label htmlFor="gstNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    GST / Registration Number
                  </label>
                  <input
                    id="gstNumber"
                    name="gstNumber"
                    type="text"
                    value={step3Data.gstNumber}
                    onChange={handleStep3Change}
                    placeholder="e.g., 27AABCU1234G1Z0"
                    className={`w-full px-4 py-2 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                      step3Data.errors.gstNumber ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {step3Data.errors.gstNumber && (
                    <p className="mt-1 text-sm text-red-600">{step3Data.errors.gstNumber}</p>
                  )}
                </div>

                {/* License File Upload */}
                <div>
                  <label htmlFor="licenseFile" className="block text-sm font-medium text-gray-700 mb-2">
                    Bank License Certificate (PDF)
                  </label>
                  <input
                    id="licenseFile"
                    name="licenseFile"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {step3Data.licenseFile && (
                    <p className="mt-1 text-sm text-green-600">
                      ✓ {step3Data.licenseFile.name} uploaded
                    </p>
                  )}
                </div>

                {/* GST File Upload */}
                <div>
                  <label htmlFor="gstFile" className="block text-sm font-medium text-gray-700 mb-2">
                    GST Certificate (PDF)
                  </label>
                  <input
                    id="gstFile"
                    name="gstFile"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {step3Data.gstFile && (
                    <p className="mt-1 text-sm text-green-600">✓ {step3Data.gstFile.name} uploaded</p>
                  )}
                </div>

                {/* Compliance Notice */}
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <span className="font-semibold">Note:</span> Your registration will be verified
                    within 24 hours. A confirmation email will be sent once approved.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Footer - Navigation Buttons */}
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 flex items-center justify-between">
            <div className="flex gap-2">
              {currentStep > 1 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Back
                </button>
              )}
              <button
                onClick={saveDraft}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Save & Continue Later
              </button>
            </div>

            <div className="flex gap-2">
              {currentStep < 3 && (
                <button
                  onClick={currentStep === 1 ? handleStep1Next : handleStep2Next}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Next
                </button>
              )}
              {currentStep === 3 && (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`px-6 py-2 rounded-lg font-semibold text-white transition-colors ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  {isSubmitting ? 'Submitting...' : 'Complete Registration'}
                </button>
              )}
            </div>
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
