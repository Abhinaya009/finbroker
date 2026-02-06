import { ArrowUpRight, Download, Filter } from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import Topbar from '../../components/layout/Topbar';
import SectionHeader from '../../components/common/SectionHeader';
import StatCard from '../../components/common/StatCard';
import CibilTrendChart from '../../components/dashboard/CibilTrendChart';
import CreditHealthCard from '../../components/dashboard/CreditHealthCard';
import ProfileSummary from '../../components/dashboard/ProfileSummary';
import BanksOverview from '../../components/dashboard/BanksOverview';
import ServicesTable from '../../components/dashboard/ServicesTable';
import RecommendationsGrid from '../../components/dashboard/RecommendationsGrid';
import ComplaintsTable from '../../components/dashboard/ComplaintsTable';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import { userDashboardData } from '../../data/userDashboardData';

const UserDashboard = () => {
  const { user, cibil, stats, services, recommendations, complaints, activity, banks } = userDashboardData;

  return (
    <AppShell>
      <div className="space-y-10">
        <Topbar userName={user.name} kycStatus={user.kycStatus} />

        <section className="grid gap-6 lg:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.label} label={item.label} value={item.value} change={item.change} tone={item.tone} />
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <SectionHeader
              title="CIBIL trend"
              description="Track score movement and credit health across recent months."
              action={
                <button className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  <Download size={16} /> Export report
                </button>
              }
            />
            <div className="mt-6">
              <CibilTrendChart data={cibil.trend} />
            </div>
          </div>
          <div className="space-y-6">
            <ProfileSummary user={user} />
            <BanksOverview banks={banks} />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeader
              title="Active services"
              description="Monitor status, tenure, and EMI commitments."
              action={
                <button className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  <Filter size={16} /> Filter
                </button>
              }
            />
            <div className="mt-4">
              <ServicesTable services={services} />
            </div>
          </div>
          <CreditHealthCard cibil={cibil} />
        </section>

        <section>
          <SectionHeader
            title="Personalized recommendations"
            description="Explainable suggestions based on credit profile and usage behavior."
            action={
              <button className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
                View all <ArrowUpRight size={16} />
              </button>
            }
          />
          <div className="mt-6">
            <RecommendationsGrid items={recommendations} />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeader
              title="Complaint tracking"
              description="Track resolutions with SLA visibility and bank updates."
            />
            <div className="mt-4">
              <ComplaintsTable complaints={complaints} />
            </div>
          </div>
          <div>
            <SectionHeader title="Recent activity" />
            <div className="mt-4">
              <ActivityFeed items={activity} />
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
};

export default UserDashboard;
