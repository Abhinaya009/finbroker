import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';

const statusVariant = {
  Good: 'success',
  Fair: 'warning',
  Poor: 'danger',
};

const CreditHealthCard = ({ cibil }) => {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">CIBIL Score</p>
          <p className="text-3xl font-semibold text-slate-900 mt-2">{cibil.score}</p>
          <p className="text-xs text-slate-500 mt-1">Updated {cibil.lastUpdated}</p>
        </div>
        <Badge label={cibil.status} variant={statusVariant[cibil.status]} />
      </div>
      <div className="mt-6 space-y-4">
        {cibil.breakdown.map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold">{item.label}</span>
              <span>{item.value}%</span>
            </div>
            <div className="mt-2">
              <ProgressBar value={item.value} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreditHealthCard;
