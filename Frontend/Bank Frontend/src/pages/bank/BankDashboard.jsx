import { ArrowUpRight, Settings, Users2, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useDashboardKPIs } from '../../hooks/useDashboardKPIs';
import BankAppShell from '../../components/layout/BankAppShell';
import BankTopbar from '../../components/layout/BankTopbar';
import SectionHeader from '../../components/common/SectionHeader';
import DynamicKPICard from '../../components/common/DynamicKPICard';
import AdoptionChart from '../../components/dashboard/AdoptionChart';
import HighPerformers from '../../components/dashboard/HighPerformers';
import BankServicesTable from '../../components/dashboard/BankServicesTable';
import EnhancedComplaintsWidget from '../../components/dashboard/EnhancedComplaintsWidget';
import { bankDashboardData } from '../../data/bankDashboardData';

const BankDashboard = () => {
  const navigate = useNavigate();
  const { bankData } = useAuth();
  const [dateFilter, setDateFilter] = useState({ startDate: null, endDate: null });
  
  // Fetch dynamic KPIs with auto-refresh every 5 minutes
  const { kpis, loading, error, lastUpdated, refresh } = useDashboardKPIs(dateFilter, 300000);
  
  const { adoption, highPerformers, services, insights } = bankDashboardData;
  const [complaints, setComplaints] = useState(bankDashboardData.complaints);

  const handleResolveComplaint = (id) => {
     navigate(`/complaints?id=${id}`);
  };

  // Use logged-in bank name, fallback to HDFC if not available
  const bank = {
    name: bankData?.bankName || 'HDFC Bank',
    compliance: 'Compliant',
    lastAudit: 'Dec 28, 2025',
    manager: 'Riya Shah',
    region: 'West India',
  };

  return (
    <BankAppShell>
      <div className="space-y-10">
        <BankTopbar bank={bank} />

        {/* KPI Cards Section with Refresh */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Key Performance Indicators</h2>
              {lastUpdated && (
                <p className="text-xs text-slate-500 mt-1">
                  Last updated: {new Date(lastUpdated).toLocaleTimeString()}
                </p>
              )}
            </div>
            <button
              onClick={refresh}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition disabled:opacity-50"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>

          {error && (
            <div className="mb-4 p-4 rounded-lg bg-rose-50 border border-rose-200">
              <p className="text-sm text-rose-600 font-medium">Error loading KPIs: {error}</p>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {loading && !kpis ? (
              // Loading skeleton
              <>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="rounded-3xl bg-white border border-slate-100 p-6 shadow-sm">
                    <div className="h-4 w-32 bg-slate-200 rounded animate-pulse mb-4"></div>
                    <div className="h-8 w-24 bg-slate-200 rounded animate-pulse"></div>
                  </div>
                ))}
              </>
            ) : kpis ? (
              <>
                <DynamicKPICard
                  label={kpis.totalCustomers.label}
                  value={kpis.totalCustomers.value}
                  change={kpis.totalCustomers.change}
                  icon={kpis.totalCustomers.icon}
                  highlight={kpis.totalCustomers.highlight}
                  isLoading={loading}
                  clickable={true}
                  onClick={() => navigate('/bank/customer-insights')}
                />
                <DynamicKPICard
                  label={kpis.activeServices.label}
                  value={kpis.activeServices.value}
                  change={kpis.activeServices.change}
                  icon={kpis.activeServices.icon}
                  highlight={kpis.activeServices.highlight}
                  isLoading={loading}
                  clickable={true}
                  onClick={() => navigate('/services')}
                />
                <DynamicKPICard
                  label={kpis.openComplaints.label}
                  value={kpis.openComplaints.value}
                  change={kpis.openComplaints.change}
                  icon={kpis.openComplaints.icon}
                  highlight={kpis.openComplaints.highlight}
                  isLoading={loading}
                  clickable={true}
                  onClick={() => navigate('/complaints')}
                />
                <DynamicKPICard
                  label={kpis.growthRate.label}
                  value={kpis.growthRate.value}
                  change={kpis.growthRate.change}
                  icon={kpis.growthRate.icon}
                  highlight={kpis.growthRate.highlight}
                  isPercentage={kpis.growthRate.isPercentage}
                  isLoading={loading}
                  clickable={true}
                  onClick={() => navigate('/analytics/growth')}
                />
              </>
            ) : null}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <SectionHeader
              title="User adoption by CIBIL score"
              description="Adoption distribution across score brackets for active services."
              action={
                <button 
                  onClick={() => navigate('/analytics/growth')}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  <Users2 size={16} /> View analytics
                </button>
              }
            />
            <div className="mt-6">
              <AdoptionChart data={adoption} />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <SectionHeader
              title="Portfolio signals"
              description="Key performance indicators for this month."
            />
            <div className="mt-6 space-y-4">
              {insights.map((item) => (
                <div key={item.label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500">{item.label}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-lg font-semibold text-slate-900">{item.value}</p>
                    <span className="text-xs font-semibold text-emerald-600">{item.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeader
              title="Service inventory"
              description="Manage active services, eligibility and adoption performance."
              action={
                <button 
                  onClick={() => navigate('/services')}
                  className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition"
                >
                  <Settings size={16} /> Manage services
                </button>
              }
            />
            <div className="mt-4">
              <BankServicesTable services={services} />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <SectionHeader
              title="High performers"
              description="Top services driving adoption and growth."
            />
            <div className="mt-6">
              <HighPerformers items={highPerformers} />
              <button 
                onClick={() => navigate('/services')}
                className="mt-6 w-full rounded-2xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition inline-flex items-center justify-center gap-2"
              >
                See all services <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </section>

        <section>
          <SectionHeader
            title="Complaint management"
            description="Direct bank response workflow. Admin is monitoring-only."
          />
          <div className="mt-4">
            <EnhancedComplaintsWidget 
              complaints={complaints} 
              onViewAll={() => navigate('/complaints')}
              onResolve={handleResolveComplaint}
            />
          </div>
        </section>
      </div>
    </BankAppShell>
  );
};

export default BankDashboard;
