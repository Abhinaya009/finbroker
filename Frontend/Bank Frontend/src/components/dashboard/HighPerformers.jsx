import Sparkline from './Sparkline';

const rankLabels = ['🥇', '🥈', '🥉'];

const HighPerformers = ({ items }) => {
  return (
    <div className="space-y-4">
      {items.map((svc, index) => (
        <div
          key={svc.id || svc.name}
          title="High approvals due to relaxed CIBIL + fast SLA"
          className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-sm font-semibold">
              {rankLabels[index] || `#${index + 1}`}
            </div>
            <div>
              <p className="font-semibold text-slate-900">{svc.name}</p>
              <p className="text-xs text-slate-500 mt-1">
                Approval rate {svc.approvals ?? '—'}% • {svc.users ?? 0} active users
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Sparkline data={svc.trend || []} />
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
              {svc.growth > 0 ? '+' : ''}
              {svc.growth ?? 0}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HighPerformers;
