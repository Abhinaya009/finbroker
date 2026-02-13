import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import BankAppShell from '../../components/layout/BankAppShell';
import { getMyServices, getBankApplications } from '../../services/api';
import {
  CreditCard, Users, CheckCircle, Clock, XCircle, ArrowUpRight,
  RefreshCw, Briefcase, BarChart3,
} from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color, onClick }) => (
  <div onClick={onClick}
    className={`bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-all ${onClick ? 'cursor-pointer hover:scale-105' : ''}`}>
    <div className="flex items-center justify-between mb-4">
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
        <Icon size={24} className="text-white" />
      </div>
      {onClick && <ArrowUpRight size={16} className="text-slate-400" />}
    </div>
    <p className="text-sm text-slate-500 font-medium">{title}</p>
    <p className="text-3xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const BankDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const safe = async (fn) => { try { return await fn(); } catch { return []; } };
      const [svc, apps] = await Promise.all([safe(getMyServices), safe(getBankApplications)]);
      setServices(Array.isArray(svc) ? svc : []);
      setApplications(Array.isArray(apps) ? apps : []);
      setLoading(false);
    };
    load();
  }, []);

  const approvedApps = applications.filter(a => a.serviceStatus === 'Approved').length;
  const pendingApps = applications.filter(a => a.serviceStatus === 'Submitted').length;
  const rejectedApps = applications.filter(a => a.serviceStatus === 'Rejected').length;
  const recentApps = [...applications].sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt)).slice(0, 5);

  return (
    <BankAppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome, <span className="text-indigo-600">{user?.bankName || 'Bank'}</span>
          </h1>
          <p className="text-slate-500 mt-1">Your bank portal overview</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><RefreshCw size={40} className="text-indigo-500 animate-spin" /></div>
        ) : (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Services" value={services.length} icon={CreditCard} color="bg-indigo-600" onClick={() => navigate('/services')} />
              <StatCard title="Total Applications" value={applications.length} icon={Users} color="bg-blue-600" onClick={() => navigate('/applications')} />
              <StatCard title="Approved" value={approvedApps} icon={CheckCircle} color="bg-emerald-600" />
              <StatCard title="Pending" value={pendingApps} icon={Clock} color="bg-amber-600" />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button onClick={() => navigate('/services/new')}
                className="bg-gradient-to-br from-indigo-600 to-purple-600 p-6 rounded-2xl text-white hover:shadow-xl transition-all text-left">
                <Briefcase size={24} className="mb-3" />
                <h3 className="text-lg font-bold mb-1">Add New Service</h3>
                <p className="text-indigo-100 text-sm">Create a new financial service offering</p>
              </button>
              <button onClick={() => navigate('/applications')}
                className="bg-gradient-to-br from-emerald-600 to-teal-600 p-6 rounded-2xl text-white hover:shadow-xl transition-all text-left">
                <BarChart3 size={24} className="mb-3" />
                <h3 className="text-lg font-bold mb-1">Review Applications</h3>
                <p className="text-emerald-100 text-sm">{pendingApps} pending applications</p>
              </button>
              <button onClick={() => navigate('/analytics/growth')}
                className="bg-gradient-to-br from-amber-600 to-orange-600 p-6 rounded-2xl text-white hover:shadow-xl transition-all text-left">
                <ArrowUpRight size={24} className="mb-3" />
                <h3 className="text-lg font-bold mb-1">View Analytics</h3>
                <p className="text-amber-100 text-sm">Performance insights</p>
              </button>
            </div>

            {/* Recent Applications */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Applications</h2>
              {recentApps.length === 0 ? (
                <p className="text-slate-500 text-sm py-6 text-center">No applications yet</p>
              ) : (
                <div className="space-y-3">
                  {recentApps.map((app) => (
                    <div key={app.applicationId} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{app.userFullName}</p>
                        <p className="text-xs text-slate-500">{app.userEmail} -- Service #{app.bankServiceId}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          app.serviceStatus === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                          app.serviceStatus === 'Rejected' ? 'bg-red-100 text-red-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {app.serviceStatus}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(app.appliedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </BankAppShell>
  );
};

export default BankDashboard;
