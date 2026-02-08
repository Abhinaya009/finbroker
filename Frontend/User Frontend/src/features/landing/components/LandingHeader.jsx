import React from 'react';

export default function LandingHeader({ onLogin, onRegister }) {
  return (
    <header className="relative z-10 max-w-6xl mx-auto px-6 pt-10 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-[#043730] text-white flex items-center justify-center font-black text-xl">
          FB
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#6C707B]">FinBroker</p>
          <p className="text-base font-semibold text-[#043730]">Trusted banking intelligence</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onLogin}
          className="text-base font-semibold text-[#120091] hover:text-[#043730] transition"
        >
          Login
        </button>
        <button
          type="button"
          onClick={onRegister}
          className="px-5 py-2.5 rounded-full bg-[#043730] text-white text-base font-semibold hover:opacity-90 transition"
        >
          Get Started
        </button>
      </div>
    </header>
  );
}
