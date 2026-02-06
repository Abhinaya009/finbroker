/**
 * CreateServiceModal - Modal form for creating new bank services
 */

import { useState } from 'react';
import { X, Plus, AlertCircle } from 'lucide-react';
import { useServices } from '../../context/ServicesContext';

const CreateServiceModal = ({ isOpen, onClose, onCreate }) => {
  const { categories } = useServices();
  const firstCategory = Object.keys(categories)[0] || 'LOAN';
  
  const [formData, setFormData] = useState({
    serviceName: '',
    category: firstCategory,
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
      ...formData,
      interestRate: parseFloat(formData.interestRate),
      totalCapacity: parseInt(formData.totalCapacity),
      approvalRate: parseInt(formData.approvalRate),
      features: cleanedFeatures,
      eligibility: {
        minAge: parseInt(formData.eligibility.minAge) || 18,
        maxAge: parseInt(formData.eligibility.maxAge) || 65,
        minIncome: parseInt(formData.eligibility.minIncome) || 0,
        minCreditScore: parseInt(formData.eligibility.minCreditScore) || 0,
      },
    };

    onCreate(serviceData);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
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
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={handleClose}
      >
        {/* Modal */}
        <div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-5 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                  <Plus size={20} className="text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Create New Service</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Add a new service offering for your bank
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                Basic Information
              </h3>

              {/* Service Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Service Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.serviceName}
                  onChange={(e) => handleChange('serviceName', e.target.value)}
                  className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    errors.serviceName ? 'border-red-300' : 'border-slate-200'
                  }`}
                  placeholder="e.g., Personal Loan - Instant"
                />
                {errors.serviceName && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.serviceName}
                  </p>
                )}
              </div>

              {/* Category & Status */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                  >
                    {Object.entries(categories).map(([key, config]) => (
                      <option key={key} value={key}>
                        {config.icon} {config.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                  >
                    <option value="LIVE">Live</option>
                    <option value="PAUSED">Paused</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Interest Rate & Tenure */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Interest Rate (%) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.interestRate}
                    onChange={(e) => handleChange('interestRate', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.interestRate ? 'border-red-300' : 'border-slate-200'
                    }`}
                    placeholder="e.g., 10.5"
                  />
                  {errors.interestRate && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.interestRate}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Tenure <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.tenure}
                    onChange={(e) => handleChange('tenure', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.tenure ? 'border-red-300' : 'border-slate-200'
                    }`}
                    placeholder="e.g., 12-60 months"
                  />
                  {errors.tenure && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.tenure}
                    </p>
                  )}
                </div>
              </div>

              {/* Capacity & Approval Rate */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Total Capacity <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.totalCapacity}
                    onChange={(e) => handleChange('totalCapacity', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.totalCapacity ? 'border-red-300' : 'border-slate-200'
                    }`}
                    placeholder="e.g., 10000"
                  />
                  {errors.totalCapacity && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.totalCapacity}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Approval Rate (%) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.approvalRate}
                    onChange={(e) => handleChange('approvalRate', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.approvalRate ? 'border-red-300' : 'border-slate-200'
                    }`}
                    placeholder="e.g., 85"
                  />
                  {errors.approvalRate && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.approvalRate}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                Key Features (Optional)
              </h3>
              {formData.features.map((feature, index) => (
                <input
                  key={index}
                  type="text"
                  value={feature}
                  onChange={(e) => handleFeatureChange(index, e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder={`Feature ${index + 1}`}
                />
              ))}
            </div>

            {/* Eligibility Criteria */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                Eligibility Criteria
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Min Age
                  </label>
                  <input
                    type="number"
                    value={formData.eligibility.minAge}
                    onChange={(e) => handleEligibilityChange('minAge', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="21"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Max Age
                  </label>
                  <input
                    type="number"
                    value={formData.eligibility.maxAge}
                    onChange={(e) => handleEligibilityChange('maxAge', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="60"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Min Income (₹/month)
                  </label>
                  <input
                    type="number"
                    value={formData.eligibility.minIncome}
                    onChange={(e) => handleEligibilityChange('minIncome', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="25000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Min Credit Score
                  </label>
                  <input
                    type="number"
                    value={formData.eligibility.minCreditScore}
                    onChange={(e) => handleEligibilityChange('minCreditScore', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="650"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 px-6 py-3 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
              >
                Create Service
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateServiceModal;
