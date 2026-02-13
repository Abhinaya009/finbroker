const variants = {
  success: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  warning: 'bg-amber-50 text-amber-700 border border-amber-100',
  danger: 'bg-rose-50 text-rose-700 border border-rose-100',
  info: 'bg-indigo-50 text-indigo-700 border border-indigo-100',
  neutral: 'bg-slate-100 text-slate-600 border border-slate-200',
};

const Badge = ({ label, variant = 'neutral' }) => {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${variants[variant]}`}>
      {label}
    </span>
  );
};

export default Badge;
