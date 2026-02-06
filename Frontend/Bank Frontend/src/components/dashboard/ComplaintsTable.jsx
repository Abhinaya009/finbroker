import Badge from '../common/Badge';

const statusVariant = {
  Open: 'warning',
  'In Progress': 'info',
  Resolved: 'success',
};

const ComplaintsTable = ({ complaints }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white">
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-6 py-4 font-semibold">Ticket</th>
            <th className="px-6 py-4 font-semibold">Bank</th>
            <th className="px-6 py-4 font-semibold">Service</th>
            <th className="px-6 py-4 font-semibold">Status</th>
            <th className="px-6 py-4 font-semibold">Opened</th>
            <th className="px-6 py-4 font-semibold">SLA</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {complaints.map((complaint) => (
            <tr key={complaint.id} className="hover:bg-slate-50">
              <td className="px-6 py-4 font-semibold text-slate-900">{complaint.id}</td>
              <td className="px-6 py-4 text-slate-600">{complaint.bank}</td>
              <td className="px-6 py-4 text-slate-600">{complaint.service}</td>
              <td className="px-6 py-4">
                <Badge label={complaint.status} variant={statusVariant[complaint.status] || 'neutral'} />
              </td>
              <td className="px-6 py-4 text-slate-600">{complaint.opened}</td>
              <td className="px-6 py-4 text-slate-600">{complaint.sla}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComplaintsTable;
