/**
 * AuthHeader
 * Title and subtitle for auth pages
 */

import React from 'react';

export default function AuthHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8">
      {eyebrow && (
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#6C707B]">
          {eyebrow}
        </p>
      )}
      <h1
        className="text-[30px] sm:text-[34px] font-semibold text-[#043730] mt-2"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="text-[15px] text-[#6C707B] mt-2 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
