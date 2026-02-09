/**
 * PrimaryButton
 * Shared CTA button for auth flows
 */

import React from 'react';

export default function PrimaryButton({
  children,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`
        w-full py-3 px-4 rounded-lg font-semibold text-white transition-all duration-200
        flex items-center justify-center gap-2
        ${disabled ? 'bg-slate-400 cursor-not-allowed' : 'bg-[#043730] hover:opacity-90 active:scale-[0.99]'}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
