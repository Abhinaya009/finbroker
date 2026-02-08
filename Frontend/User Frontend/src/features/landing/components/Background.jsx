import React from 'react';
import { motion } from 'framer-motion';

export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F3F2EE] to-[#F3F2EE]" />
      <motion.div
        className="absolute -top-28 right-6 h-64 w-64 rounded-full bg-[#1DA1F2]/20 blur-3xl"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-32 -left-16 h-72 w-72 rounded-full bg-[#120091]/15 blur-3xl"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-[#043730]/10 blur-3xl"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_center,_#043730_1px,_transparent_1px)] [background-size:24px_24px]" />
    </div>
  );
}
