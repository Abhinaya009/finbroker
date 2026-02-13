import { useState, useEffect } from 'react';
import BankAppShell from '../../components/layout/BankAppShell';
import { getMyServices, getBankApplications } from '../../services/api';
import { RefreshCw, BarChart3 } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#0ea5e9', '#8b5cf6'];
const STATUS_COLORS = ['#f59e0b', '#10b981', '#ef4444']; // Submitted, Approved, Rejected

const AnalyticsGrowth = () => {
  const [services, setServices] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const safe = async (fn) => { try { return await fn(); } catch { return []; } };
    const load = async () => {
      setLoading(true);
      const [svc, apps] = await Promise.all([safe(getMyServices), safe(getBankApplications)]);
      setServices(Array.isArray(svc) ? svc : []);
      setApplications(Array.isArray(apps) ? apps : []);
      setLoading(false);
    };
    load();
  }, []);

  // Application status breakdown
  const statusData = [
    { name: 'Submitted', value: applications.filter(a => a.serviceStatus === 'Submitted').length },
    { name: 'Approved', value: applications.filter(a => a.serviceStatus === 'Approved').length },
    { name: 'Rejected', value: applications.filter(a => a.serviceStatus === 'Rejected').length },
  ];

  // Applications per service
  const appsPerService = {};
  applications.forEach((app) => {
    const key = `Service #${app.bankServiceId}`;
    appsPerService[key] = (appsPerService[key] || 0) + 1;
  });
  const appsPerServiceData = Object.entries(appsPerService).map(([name, count]) => ({ name, applications: count }));

  // Services by interest rate (bar chart)
  const serviceRateData = services.map(s => ({ name: s.title, rate: s.interestRate }));

  return (
    <BankAppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analytics</h1>
          <p className="text-slate-500 mt-1">Performance insights from your services and applications</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
        ) : services.length === 0 && applications.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <BarChart3 size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No Data Yet</h3>
            <p className="text-slate-500">Create services and receive applications to see analytics.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Application Status Breakdown */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-base font-bold text-slate-900 mb-4">Application Status</h3>
              {applications.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">No applications yet</p>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={4} dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}>
                      {statusData.map((_, i) => <Cell key={i} fill={STATUS_COLORS[i]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Applications per Service */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-base font-bold text-slate-900 mb-4">Applications per Service</h3>
              {appsPerServiceData.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">No data</p>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={appsPerServiceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="applications" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Service Interest Rates */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 lg:col-span-2">
              <h3 className="text-base font-bold text-slate-900 mb-4">Service Interest Rates</h3>
              {serviceRateData.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">No services</p>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={serviceRateData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 12 }} unit="%" />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Bar dataKey="rate" fill="#10b981" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        )}
      </div>
    </BankAppShell>
  );
};

export default AnalyticsGrowth;
