import React from 'react';
import { motion } from 'framer-motion';
import { Building2, CreditCard, Landmark } from 'lucide-react';
import ServiceCard from './ServiceCard';

const iconMap = {
  loans: Landmark,
  'credit-cards': CreditCard,
  accounts: Building2,
};

export default function ServicesSection({ services, onApply, onExplore, onSelect, fadeUp }) {
  return (
    <section id="services-preview" className="max-w-6xl mx-auto px-6 py-16">
      <motion.div {...fadeUp}>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-[#6C707B]">Services Preview</p>
            <h2 className="text-[28px] sm:text-[32px] font-semibold text-[#043730] mt-3">
              A smarter way to preview banking services
            </h2>
            <p className="text-[16px] sm:text-[17px] text-[#6C707B] mt-3 max-w-2xl leading-relaxed">
              Get a clear view of high-demand products with transparent comparisons and eligibility highlights.
            </p>
          </div>
          <button
            type="button"
            onClick={onExplore}
            className="px-5 py-2 rounded-full border border-[#120091] text-sm font-semibold text-[#120091] hover:-translate-y-0.5 hover:shadow-md transition"
          >
            View all services
          </button>
        </div>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-10">
        {services.map((service, index) => {
          const Icon = iconMap[service.id];
          const withIcon = { ...service, icon: Icon ? <Icon size={22} /> : null };
          return (
            <motion.div
              key={service.id}
              {...fadeUp}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <ServiceCard service={withIcon} onApply={onApply} onSelect={onSelect} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
