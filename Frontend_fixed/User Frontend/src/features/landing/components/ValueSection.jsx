import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Lock, ShieldCheck, Sparkles } from 'lucide-react';

const iconMap = [Sparkles, BadgeCheck, ShieldCheck, Lock];

export default function ValueSection({ points, fadeUp }) {
  return (
    <section id="why-finbroker" className="bg-[#F3F2EE]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div {...fadeUp}>
          <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-[#6C707B]">Why FinBroker</p>
          <h2 className="text-[28px] sm:text-[32px] font-semibold text-[#043730] mt-3">
            Clarity, trust, and control for every banking decision
          </h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 mt-10">
          {points.map((point, index) => {
            const Icon = iconMap[index] || Sparkles;
            return (
              <motion.div
                key={point.title}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="bg-white rounded-[20px] p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#F3F2EE] flex items-center justify-center text-[#120091]">
                  <Icon size={20} />
                </div>
                <h3 className="text-[20px] font-semibold text-[#043730] mt-4">{point.title}</h3>
                <p className="text-[15px] text-[#6C707B] mt-2 leading-relaxed">{point.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
