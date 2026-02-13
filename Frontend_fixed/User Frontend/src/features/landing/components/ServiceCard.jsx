import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ service, onApply, onSelect }) {
  return (
    <div
      className="bg-white rounded-[24px] p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition cursor-pointer"
      role="button"
      tabIndex={0}
      onClick={() => onSelect?.(service)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect?.(service);
        }
      }}
    >
      <div className="w-12 h-12 rounded-2xl bg-[#043730] text-white flex items-center justify-center">
        {service.icon}
      </div>
      <h3 className="text-[20px] font-semibold mt-4 text-[#043730]">{service.title}</h3>
      <p className="text-[15px] text-[#6C707B] mt-2 leading-relaxed">{service.description}</p>
      <p className="text-[12px] text-[#6C707B] mt-3">{service.meta}</p>
      <p className="text-[12px] text-[#6C707B] mt-2">{service.rateRange}</p>
      <p className="text-[12px] text-[#6C707B] mt-1">Eligibility: {service.eligibility}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {service.benefits.map((benefit) => (
          <span
            key={benefit}
            className="text-[11px] font-semibold text-[#043730] bg-[#043730]/10 px-2 py-1 rounded-full"
          >
            {benefit}
          </span>
        ))}
      </div>
      <p className="text-[11px] text-[#6C707B] mt-3">Supported banks: {service.banks.join(', ')}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onSelect?.(service);
          }}
          className="text-sm font-semibold text-[#120091]"
        >
          View bank details
        </button>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onApply(service);
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-[#043730] px-4 py-2 rounded-full hover:opacity-90"
        >
          Apply now
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
}
