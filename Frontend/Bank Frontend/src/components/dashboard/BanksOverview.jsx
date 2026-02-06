import { Landmark } from 'lucide-react';

const BanksOverview = ({ banks }) => {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">Banks you engage</p>
          <p className="text-lg font-semibold text-slate-900 mt-2">{banks.length} partner banks</p>
        </div>
        <div className="h-12 w-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
          <Landmark size={20} />
        </div>
      </div>
      <div className="mt-6 space-y-3">
        {banks.map((bank) => (
          <div key={bank.name} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
            <span className="text-sm font-semibold text-slate-700">{bank.name}</span>
            <span className="text-xs text-slate-500">{bank.services} services</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BanksOverview;
