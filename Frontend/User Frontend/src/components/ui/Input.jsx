/**
 * Reusable Form Input Component
 * Handles text, email, password inputs with validation
 */

import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function FormInput({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  touched,
  icon: Icon,
  disabled = false,
  required = false,
  helperText,
  className = '',
}) {
  const hasError = touched && error;

  return (
    <div className={className}>
      {/* Label */}
      {label && (
        <label htmlFor={name} className="block text-sm font-semibold text-[#043730] mb-2">
          {label}
          {required && <span className="text-[#EE5B47] ml-1">*</span>}
        </label>
      )}

      {/* Input Container */}
      <div className="relative">
        {/* Icon (Left) */}
        {Icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6C707B] pointer-events-none">
            <Icon size={18} />
          </div>
        )}

        {/* Input Field */}
        <input
          id={name}
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={`
            w-full
            ${Icon ? 'pl-10' : 'px-4'} py-3
            border border-slate-300 rounded-lg
            focus:outline-none focus:ring-2 focus:ring-[#043730] focus:border-transparent
            transition-all duration-200
            disabled:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-500
            ${hasError ? 'border-[#EE5B47] focus:ring-[#EE5B47]' : ''}
            ${disabled ? '' : 'hover:border-slate-400'}
            text-[#043730] placeholder-[#6C707B]
          `}
        />

        {/* Error Icon (Right) */}
        {hasError && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-red-500">
            <AlertCircle size={18} />
          </div>
        )}
      </div>

      {/* Error Message */}
      {hasError && (
        <p className="mt-2 text-sm text-[#EE5B47] flex items-center gap-1">
          <span>{error}</span>
        </p>
      )}

      {/* Helper Text */}
      {helperText && !hasError && (
        <p className="mt-2 text-xs text-[#6C707B]">{helperText}</p>
      )}
    </div>
  );
}
