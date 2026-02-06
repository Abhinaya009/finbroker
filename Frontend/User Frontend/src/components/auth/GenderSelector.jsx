/**
 * Gender Selector Component
 * Radio buttons for Male/Female selection
 */

import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function GenderSelector({
  label,
  name,
  value,
  onChange,
  error,
  touched,
  required = false,
  disabled = false,
  className = '',
}) {
  const hasError = touched && error;
  const options = ['Male', 'Female', 'Other'];

  return (
    <div className={className}>
      {/* Label */}
      {label && (
        <label className="block text-sm font-semibold text-slate-900 mb-3">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Radio Options */}
      <div className="space-y-3">
        {options.map((option) => (
          <div key={option} className="flex items-center">
            <input
              type="radio"
              id={`${name}_${option}`}
              name={name}
              value={option}
              checked={value === option}
              onChange={(e) => onChange(e.target.value)}
              disabled={disabled}
              className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-2 focus:ring-indigo-600 cursor-pointer"
            />
            <label
              htmlFor={`${name}_${option}`}
              className="ml-3 text-sm font-medium text-slate-700 cursor-pointer hover:text-slate-900 transition-colors"
            >
              {option}
            </label>
          </div>
        ))}
      </div>

      {/* Error Message */}
      {hasError && (
        <p className="mt-3 text-sm text-red-600 flex items-center gap-1">
          <AlertCircle size={16} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
