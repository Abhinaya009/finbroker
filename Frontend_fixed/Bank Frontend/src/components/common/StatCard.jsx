const toneStyles = {
  positive: 'text-emerald-600 bg-emerald-50',
  neutral: 'text-slate-500 bg-slate-100',
  negative: 'text-rose-600 bg-rose-50',
};

const StatCard = ({ label, value, change, tone = 'neutral' }) => {
  return (
    <div className="rounded-3xl bg-white border border-slate-100 p-6 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <div className="mt-4 flex items-end justify-between">
        <p className="text-2xl font-semibold text-slate-900">{value}</p>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${toneStyles[tone]}`}>
          {change}
        </span>
      </div>
    </div>
  );
};

export default StatCard;
