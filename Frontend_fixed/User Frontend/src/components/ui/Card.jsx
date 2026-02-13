import React from 'react';

export default function Card({ children, className = '', ...props }) {
  return (
    <div className={`rounded-2xl bg-white shadow-sm border border-slate-100 ${className}`} {...props}>
      {children}
    </div>
  );
}
