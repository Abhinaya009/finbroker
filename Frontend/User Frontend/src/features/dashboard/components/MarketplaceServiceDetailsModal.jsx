import React from 'react';
import { CheckCircle2, IndianRupee, Star, X } from 'lucide-react';

export default function MarketplaceServiceDetailsModal({ open, bank, onClose, onApply }) {
  if (!open || !bank) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-200">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Service details</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">{bank.cardName}</h2>
            <div className="mt-2 flex items-center gap-2 text-sm text-slate-500 font-semibold">
              <span>{bank.bankName}</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">
                <Star size={14} className="fill-amber-500 text-amber-500" />
                {bank.rating}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-6 space-y-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Annual Fee</p>
              <p className="mt-1 text-lg font-bold text-slate-900">
                {bank.annualFee === 0 ? 'FREE' : `₹${bank.annualFee.toLocaleString()}`}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Interest Rate</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">{bank.interestRate}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Rewards</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">{bank.rewardPoints}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">CIBIL</p>
              <p className="mt-1 text-lg font-bold text-indigo-600">{bank.cibilRequired}+</p>
            </div>
          </div>

          {bank.incomeRequired > 0 && (
            <div className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-600">
              <IndianRupee size={14} />
              Min Income: ₹{bank.incomeRequired.toLocaleString()}/month
            </div>
          )}

          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Key Features</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {bank.features?.map((feature, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 px-6 py-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onApply?.(bank)}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}
