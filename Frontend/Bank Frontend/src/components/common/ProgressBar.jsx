const ProgressBar = ({ value, tone = 'indigo' }) => {
  const toneClass =
    tone === 'green'
      ? 'bg-emerald-500'
      : tone === 'amber'
        ? 'bg-amber-500'
        : tone === 'rose'
          ? 'bg-rose-500'
          : 'bg-indigo-600';

  return (
    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
      <div
        className={`h-full rounded-full ${toneClass}`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
};

export default ProgressBar;
