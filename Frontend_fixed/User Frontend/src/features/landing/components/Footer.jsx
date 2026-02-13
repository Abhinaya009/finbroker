import React from 'react';
import { navigationLinks, supportLinks, legalLinks } from '../landingData';

export default function Footer() {
  return (
    <footer className="bg-white/70 border-t border-white/60">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#043730] text-white flex items-center justify-center font-black text-lg">
                FB
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[#6C707B]">FinBroker</p>
                <p className="text-base font-semibold text-[#043730]">Trusted banking intelligence</p>
              </div>
            </div>
            <p className="text-[14px] text-[#6C707B] mt-4 max-w-sm">
              A secure workspace to compare, apply, and track banking services with clarity and confidence.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#043730]">Navigate</p>
            <ul className="mt-3 space-y-2 text-[14px] text-[#6C707B]">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <a className="hover:text-[#043730] transition" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#043730]">Support</p>
            <ul className="mt-3 space-y-2 text-[14px] text-[#6C707B]">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  <span className="font-semibold text-[#043730]">{item.label}:</span> {item.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-10 text-[12px] text-[#6C707B]">
          <p>© 2026 FinBroker. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {legalLinks.map((link) => (
              <a key={link.label} className="hover:text-[#043730] transition" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
