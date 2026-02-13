import Badge from '../common/Badge';

const statusVariant = {
  Active: 'success',
  Paused: 'warning',
  Archived: 'neutral',
};

const BankServicesTable = ({ services }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white">
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-6 py-4 font-semibold">Service</th>
            <th className="px-6 py-4 font-semibold">Interest</th>
            <th className="px-6 py-4 font-semibold">Tenure</th>
            <th className="px-6 py-4 font-semibold">CIBIL</th>
            <th className="px-6 py-4 font-semibold">Applicants</th>
            <th className="px-6 py-4 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {services.map((service) => (
            <tr key={service.name} className="hover:bg-slate-50">
              <td className="px-6 py-4">
                <p className="font-semibold text-slate-900">{service.name}</p>
                <p className="text-xs text-slate-500">{service.type}</p>
              </td>
              <td className="px-6 py-4 text-slate-600">{service.interest}</td>
              <td className="px-6 py-4 text-slate-600">{service.tenure}</td>
              <td className="px-6 py-4 text-slate-600">{service.cibil}</td>
              <td className="px-6 py-4 text-slate-600">{service.applicants}</td>
              <td className="px-6 py-4">
                <Badge label={service.status} variant={statusVariant[service.status] || 'neutral'} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BankServicesTable;
