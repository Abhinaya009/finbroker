import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function AuthVisual({
  title = 'FinBroker Secure Access',
  subtitle = 'Calm, encrypted, and designed for modern banking workflows.',
}) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 14,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 120,
    damping: 14,
  });

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      className="relative h-full min-h-[420px] rounded-[32px] border border-white/30 bg-white/10 backdrop-blur-xl overflow-hidden"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1200 }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-[#1DA1F2]/40 via-[#120091]/30 to-transparent blur-2xl" />
        <div className="absolute bottom-10 -left-16 h-56 w-56 rounded-full bg-gradient-to-br from-[#EE5B47]/30 via-[#043730]/20 to-transparent blur-2xl" />
        <div className="absolute top-16 left-12 h-40 w-40 rounded-[32px] bg-white/70 shadow-2xl" style={{ transform: 'translateZ(60px)' }} />
        <div className="absolute bottom-16 right-12 h-48 w-48 rounded-[28px] bg-white/20 border border-white/40" style={{ transform: 'translateZ(40px)' }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),transparent_40%),radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.25),transparent_45%)]" />
      </motion.div>

      <div className="relative z-10 h-full flex flex-col justify-end p-8 text-white">
        <p className="text-[11px] uppercase tracking-[0.3em] text-white/60">FinBroker Secure Access</p>
        <h2 className="mt-3 text-2xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>
          {title}
        </h2>
        <p className="mt-3 text-sm text-white/70 leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}
