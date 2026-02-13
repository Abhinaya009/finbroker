import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ApplyPromptModal({ open, onClose, onLogin, onRegister, service }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#6C707B]">Apply for service</p>
            <h3 className="text-[20px] font-semibold text-[#043730] mt-3">
              {service ? service.title : 'Service'} application
            </h3>
            <p className="text-[15px] text-[#6C707B] mt-3 leading-relaxed">
              To proceed with your application, please log in or create an account.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button
                type="button"
                onClick={onLogin}
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#043730] text-white font-semibold hover:opacity-90 transition"
              >
                Login
              </button>
              <button
                type="button"
                onClick={onRegister}
                className="flex-1 px-4 py-2.5 rounded-xl border border-[#043730] text-[#043730] font-semibold hover:opacity-90 transition"
              >
                Create account
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 text-sm font-semibold text-[#120091] hover:text-[#043730] transition"
            >
              Not now
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
