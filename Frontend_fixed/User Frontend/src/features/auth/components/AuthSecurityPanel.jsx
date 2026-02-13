import React from 'react';
import { ShieldCheck } from 'lucide-react';

const TRUST_POINTS = [
  'Bank-grade authentication',
  'RBI-aligned security practices',
  'Encrypted data transmission',
  'No sensitive data stored in plain text',
];

export default function AuthSecurityPanel() {
  return (
    <div className="h-full rounded-[28px] bg-[#F3F2EE] p-8 shadow-[0_24px_60px_rgba(4,55,48,0.12)]">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
          <ShieldCheck size={24} className="text-[#043730]" />
        </div>
        <h2 className="text-[20px] font-semibold text-[#043730]">Secure access verification</h2>
      </div>
      <p className="mt-4 text-[14px] leading-relaxed text-[#6C707B]">
        FinBroker uses multi-layer security checks to protect your identity and financial
        information during onboarding and login.
      </p>
      <ul className="mt-6 space-y-3 text-[14px] text-[#043730]">
        {TRUST_POINTS.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-[#043730]" />
            <span className="text-[#6C707B]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
