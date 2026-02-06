import { Sparkles } from 'lucide-react';

const RecommendationsGrid = ({ items }) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Sparkles size={14} /> Recommended
            </span>
            <span className="text-xs font-semibold text-slate-500">CIBIL {item.cibilEligibility}</span>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
          <p className="text-sm text-slate-500 mt-2">{item.reason}</p>
          <div className="mt-4 rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">Bank</p>
            <p className="text-sm font-semibold text-slate-900">{item.bank}</p>
            <p className="text-xs text-slate-500 mt-2">{item.benefit}</p>
          </div>
          <button className="mt-5 w-full rounded-2xl bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-800">
            Apply Instantly
          </button>
        </div>
      ))}
    </div>
  );
};

export default RecommendationsGrid;
