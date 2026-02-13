import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function ReviewsSection({ reviews, fadeUp }) {
  return (
    <section id="reviews" className="max-w-6xl mx-auto px-6 py-16">
      <motion.div {...fadeUp}>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-[#6C707B]">Reviews & Trust</p>
            <h2 className="text-[28px] sm:text-[32px] font-semibold text-[#043730] mt-3">
              Trusted by serious banking customers
            </h2>
            <p className="text-[16px] sm:text-[17px] text-[#6C707B] mt-3 max-w-2xl leading-relaxed">
              FinBroker balances speed with compliance so your data stays protected while you move faster.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-[12px] text-[#6C707B]">
            <span className="px-3 py-1 rounded-full bg-white shadow-sm">Bank-grade security</span>
            <span className="px-3 py-1 rounded-full bg-white shadow-sm">256-bit encryption</span>
            <span className="px-3 py-1 rounded-full bg-white shadow-sm">RBI-ready workflows</span>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3 mt-10">
        {reviews.map((review, index) => (
          <motion.div
            key={review.name}
            {...fadeUp}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            className="bg-white rounded-[24px] p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition"
          >
            <div className="flex items-center gap-1">
              {Array.from({ length: review.rating }).map((_, idx) => (
                <Star key={idx} size={16} className="text-[#EE5B47] fill-[#EE5B47]" />
              ))}
            </div>
            <p className="text-[15px] text-[#6C707B] mt-4 leading-relaxed">"{review.text}"</p>
            <div className="mt-6">
              <p className="text-[15px] font-semibold text-[#043730]">{review.name}</p>
              <p className="text-[12px] text-[#6C707B]">{review.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
