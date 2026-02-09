import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ServiceDetailsModal({ open, service, onClose, onApply }) {
  return (
    <AnimatePresence>
      {open && service && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-2xl"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#6C707B]">Service details</p>
            <h3 className="text-[22px] font-semibold text-[#043730] mt-3">{service.title}</h3>
            <p className="text-[15px] text-[#6C707B] mt-2 leading-relaxed">{service.description}</p>

            <div className="mt-4 space-y-2 text-[13px] text-[#6C707B]">
              <p>{service.rateRange}</p>
              <p>Eligibility: {service.eligibility}</p>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              {service.benefits.map((benefit) => (
                <span
                  key={benefit}
                  className="text-[11px] font-semibold text-[#043730] bg-[#043730]/10 px-2 py-1 rounded-full"
                >
                  {benefit}
                </span>
              ))}
            </div>

            <div className="mt-5">
              <p className="text-sm font-semibold text-[#043730]">Participating banks</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {service.banks.map((bank) => (
                  <div key={bank} className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#6C707B]">
                    {bank}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button
                type="button"
                onClick={() => onApply(service)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#043730] text-white font-semibold hover:opacity-90 transition"
              >
                Apply now
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded-xl border border-[#043730] text-[#043730] font-semibold hover:opacity-90 transition"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
