import { useState, useEffect } from 'react';
import BankAppShell from '../../components/layout/BankAppShell';
import { getBankApplications } from '../../services/api';
import { RefreshCw, Users, Mail, Phone, CheckCircle, Clock, XCircle } from 'lucide-react';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getBankApplications()
      .then((data) => {
        if (!Array.isArray(data)) { setCustomers([]); return; }
        // Only approved applications, deduplicate by userId
        const approved = data.filter(app => app.serviceStatus === 'Approved');
        const userMap = {};
        approved.forEach((app) => {
          if (!userMap[app.userId] || new Date(app.appliedAt) > new Date(userMap[app.userId].appliedAt)) {
            userMap[app.userId] = app;
          }
        });
        setCustomers(Object.values(userMap));
      })
      .catch(() => setCustomers([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <BankAppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Customers</h1>
          <p className="text-slate-500 mt-1">Users with at least one approved service</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
        ) : customers.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <Users size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No Customers Yet</h3>
            <p className="text-slate-500">Users who apply for your services will appear here.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-900">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-900">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-900">Phone</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-900">Last Applied</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {customers.map((c) => (
                    <tr key={c.userId} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4 text-sm font-semibold text-slate-900">{c.userFullName}</td>
                      <td className="px-6 py-4 text-sm text-slate-600 font-mono">{c.userEmail}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{c.userPhoneNumber}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(c.appliedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </BankAppShell>
  );
};

export default Customers;
