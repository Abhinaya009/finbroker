import React from 'react';

/**
 * Badge Component
 * Displays status or category badges with color coding
 * 
 * @component
 * @example
 * <Badge variant="success" label="Active" />
 */
const Badge = ({ variant = 'default', label, size = 'md' }) => {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
    active: 'bg-emerald-100 text-emerald-700',
    inactive: 'bg-slate-100 text-slate-600',
    pending: 'bg-amber-100 text-amber-700',
  };

  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3.5 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span className={`inline-flex items-center gap-2 rounded-[12px] font-semibold whitespace-nowrap ${variants[variant] || variants.default} ${sizes[size]}`}>
      {label}
    </span>
  );
};

export default Badge;
