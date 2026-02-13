/**
 * EditServiceModal - Modal form for editing existing bank services
 */

import { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';
import { useServices } from '../../context/ServicesContext';

const EditServiceModal = ({ isOpen, onClose, onUpdate, service }) => {
  const { categories } = useServices();
  
  const [formData, setFormData] = useState({
    serviceName: '',
    category: 'LOAN',
    interestRate: '',
    tenure: '',
    adoptionUsers: 0,
    totalCapacity: '',
    approvalRate: '',
    status: 'LIVE',
    features: ['', '', '', ''],
    eligibility: {
      minAge: 21,
      maxAge: 60,
      minIncome: '',
      minCreditScore: '',
    },
  });

  const [errors, setErrors] = useState({});

  // Populate form when service changes
  useEffect(() => {
    if (service) {
      setFormData({
        serviceName: service.serviceName || '',
        category: service.category || 'LOAN',
        interestRate: service.interestRate || '',
        tenure: service.tenure || '',
        adoptionUsers: service.adoptionUsers || 0,
        totalCapacity: service.totalCapacity || '',
        approvalRate: service.approvalRate || '',
        status: service.status || 'LIVE',
        features: service.features?.length ? [...service.features, '', '', '', ''].slice(0, 4) : ['', '', '', ''],
        eligibility: {
          minAge: service.eligibility?.minAge || 21,
          maxAge: service.eligibility?.maxAge || 60,
          minIncome: service.eligibility?.minIncome || '',
          minCreditScore: service.eligibility?.minCreditScore || '',
        },
      });
    }
  }, [service]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleEligibilityChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      eligibility: {
        ...prev.eligibility,
        [field]: value,
      },
    }));
  };

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData((prev) => ({
      ...prev,
      features: newFeatures,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.serviceName.trim()) {
      newErrors.serviceName = 'Service name is required';
    }

    if (!formData.interestRate || formData.interestRate <= 0) {
      newErrors.interestRate = 'Interest rate must be greater than 0';
    }

    if (!formData.tenure.trim()) {
      newErrors.tenure = 'Tenure is required';
    }

    if (!formData.totalCapacity || formData.totalCapacity <= 0) {
      newErrors.totalCapacity = 'Capacity must be greater than 0';
    }

    if (!formData.approvalRate || formData.approvalRate < 0 || formData.approvalRate > 100) {
      newErrors.approvalRate = 'Approval rate must be between 0 and 100';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // Clean up features (remove empty ones)
    const cleanedFeatures = formData.features.filter((f) => f.trim() !== '');

    const serviceData = {
      ...service,
      ...formData,
      interestRate: parseFloat(formData.interestRate),
      totalCapacity: parseInt(formData.totalCapacity),
      approvalRate: parseInt(formData.approvalRate),
      features: cleanedFeatures,
      eligibility: {
        minAge: parseInt(formData.eligibility.minAge),
        maxAge: parseInt(formData.eligibility.maxAge),
        minIncome: parseInt(formData.eligibility.minIncome) || 0,
        minCreditScore: parseInt(formData.eligibility.minCreditScore) || 0,
      },
      lastUpdated: new Date().toISOString(),
    };

    onUpdate(serviceData);
    handleClose();
  };

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-indigo-700 px-8 py-6 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Edit Service</h2>
              <p className="text-indigo-100 text-sm mt-1">Update service information and configuration</p>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors"
            >
              <X size={24} className="text-white" />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-180px)]">
          <div className="px-8 py-6 space-y-6">
            {/* Basic Information */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Service Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Service Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.serviceName}
                    onChange={(e) => handleChange('serviceName', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.serviceName ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="e.g., Personal Loan - Quick Approval"
                  />
                  {errors.serviceName && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.serviceName}
                    </p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                  >
                    {Object.entries(categories).map(([key, config]) => (
                      <option key={key} value={key}>
                        {config.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                  >
                    <option value="LIVE">Live</option>
                    <option value="PAUSED">Paused</option>
                  </select>
                </div>

                {/* Interest Rate */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Interest Rate (%) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.interestRate}
                    onChange={(e) => handleChange('interestRate', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.interestRate ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="e.g., 10.5"
                  />
                  {errors.interestRate && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.interestRate}
                    </p>
                  )}
                </div>

                {/* Tenure */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Tenure <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.tenure}
                    onChange={(e) => handleChange('tenure', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.tenure ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="e.g., 12-60 months"
                  />
                  {errors.tenure && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.tenure}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Capacity & Performance */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Capacity & Performance</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Total Capacity */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Total Capacity <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.totalCapacity}
                    onChange={(e) => handleChange('totalCapacity', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.totalCapacity ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="e.g., 10000"
                  />
                  {errors.totalCapacity && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.totalCapacity}
                    </p>
                  )}
                </div>

                {/* Approval Rate */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Approval Rate (%) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.approvalRate}
                    onChange={(e) => handleChange('approvalRate', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.approvalRate ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="e.g., 85"
                  />
                  {errors.approvalRate && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.approvalRate}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Key Features</h3>
              <div className="space-y-3">
                {formData.features.map((feature, index) => (
                  <input
                    key={index}
                    type="text"
                    value={feature}
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder={`Feature ${index + 1} (optional)`}
                  />
                ))}
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Eligibility Criteria</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Minimum Age
                  </label>
                  <input
                    type="number"
                    value={formData.eligibility.minAge}
                    onChange={(e) => handleEligibilityChange('minAge', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Maximum Age
                  </label>
                  <input
                    type="number"
                    value={formData.eligibility.maxAge}
                    onChange={(e) => handleEligibilityChange('maxAge', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Minimum Income (₹/month)
                  </label>
                  <input
                    type="number"
                    value={formData.eligibility.minIncome}
                    onChange={(e) => handleEligibilityChange('minIncome', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Minimum Credit Score
                  </label>
                  <input
                    type="number"
                    value={formData.eligibility.minCreditScore}
                    onChange={(e) => handleEligibilityChange('minCreditScore', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Optional"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-white border-t border-slate-200 px-8 py-5 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-2.5 border border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30"
            >
              <Save size={18} />
              Update Service
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditServiceModal;
