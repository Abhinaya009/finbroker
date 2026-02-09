/**
 * HelperText
 * Shared helper message for auth flows
 */

import React from 'react';

const toneStyles = {
  muted: 'text-[#6C707B]',
  info: 'text-[#120091]',
  success: 'text-[#043730] bg-[#043730]/10',
  danger: 'text-[#EE5B47] bg-[#EE5B47]/10',
};

export default function HelperText({ children, tone = 'muted', className = '' }) {
  const toneClass = toneStyles[tone] || toneStyles.muted;
  const isPill = tone === 'success' || tone === 'danger';

  return (
    <div className={`${isPill ? 'rounded-lg px-3 py-2 text-sm' : 'text-sm'} ${toneClass} ${className}`}>
      {children}
    </div>
  );
}
