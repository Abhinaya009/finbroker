/**
 * AddCategoryModal - Modal for creating new service categories
 */

import { useState } from 'react';
import { X, Plus, AlertCircle, Palette } from 'lucide-react';

const ICON_OPTIONS = ['💳', '💰', '🏦', '📊', '🏠', '🚗', '🎓', '💼', '📱', '⚡', '🌟', '🎯', '💎', '🔐', '🌐', '📈'];

const COLOR_OPTIONS = [
  { name: 'Indigo', value: 'text-indigo-600 border-indigo-200 bg-indigo-50' },
  { name: 'Blue', value: 'text-blue-600 border-blue-200 bg-blue-50' },
  { name: 'Green', value: 'text-green-600 border-green-200 bg-green-50' },
  { name: 'Purple', value: 'text-purple-600 border-purple-200 bg-purple-50' },
  { name: 'Pink', value: 'text-pink-600 border-pink-200 bg-pink-50' },
  { name: 'Orange', value: 'text-orange-600 border-orange-200 bg-orange-50' },
  { name: 'Teal', value: 'text-teal-600 border-teal-200 bg-teal-50' },
  { name: 'Cyan', value: 'text-cyan-600 border-cyan-200 bg-cyan-50' },
  { name: 'Amber', value: 'text-amber-600 border-amber-200 bg-amber-50' },
  { name: 'Emerald', value: 'text-emerald-600 border-emerald-200 bg-emerald-50' },
];

const AddCategoryModal = ({ isOpen, onClose, onCreate, existingCategories = [] }) => {
  const [formData, setFormData] = useState({
    key: '',
    label: '',
    icon: '💳',
    color: 'text-indigo-600 border-indigo-200 bg-indigo-50',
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

  const generateKey = (label) => {
    return label
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_|_$/g, '');
  };

  const handleLabelChange = (value) => {
    handleChange('label', value);
    // Auto-generate key from label
    if (value) {
      handleChange('key', generateKey(value));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.label.trim()) {
      newErrors.label = 'Category name is required';
    }

    if (!formData.key.trim()) {
      newErrors.key = 'Category key is required';
    } else if (existingCategories.includes(formData.key)) {
      newErrors.key = 'This category key already exists';
    } else if (!/^[A-Z0-9_]+$/.test(formData.key)) {
      newErrors.key = 'Key must contain only uppercase letters, numbers, and underscores';
    }

    if (!formData.icon) {
      newErrors.icon = 'Please select an icon';
    }

    if (!formData.color) {
      newErrors.color = 'Please select a color';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const categoryData = {
      key: formData.key,
      config: {
        label: formData.label,
        icon: formData.icon,
        color: formData.color,
      },
    };

    onCreate(categoryData);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      key: '',
      label: '',
      icon: '💳',
      color: 'text-indigo-600 border-indigo-200 bg-indigo-50',
    });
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
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-indigo-700 px-8 py-6 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Create New Category</h2>
              <p className="text-indigo-100 text-sm mt-1">Add a new service category to organize your offerings</p>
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
            {/* Category Name */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Category Information</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Category Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.label}
                    onChange={(e) => handleLabelChange(e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.label ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="e.g., Home Loans, Insurance Plans"
                  />
                  {errors.label && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.label}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Category Key <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.key}
                    onChange={(e) => handleChange('key', e.target.value.toUpperCase())}
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm ${
                      errors.key ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="e.g., HOME_LOAN, INSURANCE"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Used internally (auto-generated from name, can be customized)
                  </p>
                  {errors.key && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.key}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Icon Selection */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Choose Icon</h3>
              <div className="grid grid-cols-8 gap-3">
                {ICON_OPTIONS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => handleChange('icon', icon)}
                    className={`aspect-square rounded-xl text-3xl flex items-center justify-center transition-all border-2 ${
                      formData.icon === icon
                        ? 'bg-indigo-100 border-indigo-500 scale-110 shadow-lg'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:scale-105'
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
              {errors.icon && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.icon}
                </p>
              )}
            </div>

            {/* Color Selection */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Palette size={20} className="text-indigo-600" />
                Choose Color Theme
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {COLOR_OPTIONS.map((colorOption) => (
                  <button
                    key={colorOption.name}
                    type="button"
                    onClick={() => handleChange('color', colorOption.value)}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all border-2 ${
                      formData.color === colorOption.value
                        ? `${colorOption.value} scale-105 shadow-lg`
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {colorOption.name}
                  </button>
                ))}
              </div>
              {errors.color && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.color}
                </p>
              )}
            </div>

            {/* Preview */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Preview</h3>
              <div className="flex items-center justify-center">
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 shadow-sm" 
                     style={{ 
                       backgroundColor: formData.color.split(' ').find(c => c.startsWith('bg-'))?.replace('bg-', 'rgba(var(--') + ', 0.1)',
                       borderColor: formData.color.split(' ').find(c => c.startsWith('border-'))?.replace('border-', 'rgba(var(--') + ', 0.3)'
                     }}>
                  <span className="text-2xl">{formData.icon}</span>
                  <span className={`text-lg font-bold ${formData.color.split(' ')[0]}`}>
                    {formData.label || 'Category Name'}
                  </span>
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
              <Plus size={18} />
              Create Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategoryModal;
