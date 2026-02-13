/**
 * AuthLayout
 * Shared layout for login/register pages
 */

import React from 'react';
import PageTransition from '../animations/PageTransition';

export default function AuthLayout({
  children,
  visual = null,
  maxWidthClass = 'max-w-xl',
  cardClassName = '',
  containerClassName = '',
}) {
  return (
    <div className={`relative min-h-screen overflow-hidden px-4 py-12 ${containerClassName}`}>
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#f7f2e8,transparent_55%),radial-gradient(circle_at_20%_80%,#e2eef2,transparent_45%)]" />
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#1DA1F2]/15 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#EE5B47]/10 blur-3xl" />
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#cbd5f520 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 lg:flex-row lg:items-center">
        <PageTransition>
          <div className={`w-full ${maxWidthClass}`}>
            <div className={`rounded-[28px] bg-white/90 shadow-[0_30px_90px_rgba(4,55,48,0.18)] backdrop-blur-xl px-6 py-8 sm:px-8 ${cardClassName}`}>
              {children}
            </div>
          </div>
        </PageTransition>
        <div className="hidden flex-1 lg:block">{visual}</div>
      </div>
    </div>
  );
}
