import React from 'react';
import { ArrowUpRight, BadgeCheck, Lock, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection({ onExplore, onRegister, onLogin, fadeUp }) {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-20">
      <motion.div {...fadeUp}>
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/70 border border-white/60 text-xs font-semibold text-[#6C707B]">
          <ShieldCheck size={14} className="text-[#120091]" /> Bank-grade security, RBI-aligned flows
        </div>
        <h1 className="text-[48px] sm:text-[58px] font-bold leading-[1.06] mt-6 text-[#043730]">
          One platform. Smarter banking decisions.
        </h1>
        <p className="text-[17px] sm:text-[18px] text-[#6C707B] mt-5 max-w-2xl leading-relaxed">
          FinBroker aggregates loans, cards, and accounts so you can compare, apply, and track everything from a
          single secure workspace.
        </p>
        <div className="flex flex-wrap items-center gap-4 mt-8">
          <button
            type="button"
            onClick={onExplore}
            className="px-6 py-3 rounded-xl border border-[#120091] text-[#120091] font-semibold flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-lg transition"
          >
            Explore Services
            <ArrowUpRight size={18} />
          </button>
          <button
            type="button"
            onClick={onRegister}
            className="px-6 py-3 rounded-xl bg-[#043730] text-white font-semibold hover:-translate-y-0.5 hover:shadow-lg transition"
          >
            Get Started
          </button>
        </div>
        <button
          type="button"
          onClick={onLogin}
          className="mt-4 text-sm font-semibold text-[#120091] hover:text-[#043730] transition"
        >
          Already a user? Login
        </button>
        <div className="flex flex-wrap gap-4 mt-10 text-[12px] text-[#6C707B]">
          <span className="flex items-center gap-2">
            <Lock size={14} className="text-[#120091]" /> 256-bit encryption
          </span>
          <span className="flex items-center gap-2">
            <BadgeCheck size={14} className="text-[#120091]" /> Trusted by users across India
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-[#120091]" /> Continuous monitoring
          </span>
        </div>
      </motion.div>
    </section>
  );
}
