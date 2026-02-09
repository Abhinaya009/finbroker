import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PageHeader,
  StatCard,
  SectionCard,
} from '../components/common';
import {
  UserGrowthChart,
  EcosystemMixChart,
  BankAdoptionChart,
  CibilDistributionChart,
  ComplaintsOverview,
  BanksOverview,
} from '../components/dashboard';
import ComplaintDesk from './ComplaintDesk';
import {
  STATS_CARDS_DATA,
  USER_GROWTH_DATA,
  ECOSYSTEM_DATA,
  BANK_ADOPTION,
  CIBIL_DISTRIBUTION,
  COMPLAINTS_DATA,
  BANKS_DATA,
} from '../data/dummyData';
import { ChevronRight } from 'lucide-react';

/**
 * AdminDashboard Component
 * Main admin dashboard showing platform overview, metrics, and analytics
 * 
 * Features:
 * - Key metrics cards with trends
 * - Platform growth visualization
 * - Service ecosystem distribution
 * - Bank adoption rates
 * - CIBIL score distribution
 * - Recent partner activities
 * - Complaint management overview
 * - Banks and services listings
 */
const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      {/* Page Header */}
      <PageHeader
        title="Global Controller"
        description="Aggregated platform oversight and ecosystem monitoring."
      />

      {/* Key Metrics */}
      <section>
        <h2 className="text-lg font-black text-slate-900 mb-6">Platform Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_CARDS_DATA.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
              trend={stat.trend}
            />
          ))}
        </div>
      </section>

      {/* Quick Navigation to Management Sections */}
      <section>
        <h2 className="text-lg font-black text-slate-900 mb-6">Management Sections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Onboarded Banks */}
          <button
            onClick={() => navigate('/onboarded-banks')}
            className="bg-white rounded-[24px] p-6 border border-slate-200 hover:border-indigo-400 transition-all hover:shadow-lg text-left"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">🏛️</span>
              <div className="flex-1">
                <h3 className="text-lg font-black text-slate-900 mb-2">Onboarded Banks</h3>
                <p className="text-sm text-slate-600 mb-4">View and manage all registered banks</p>
                <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm">
                  Explore <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </button>

          {/* Platform Products */}
          <button
            onClick={() => navigate('/platform-products')}
            className="bg-white rounded-[24px] p-6 border border-slate-200 hover:border-indigo-400 transition-all hover:shadow-lg text-left"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">📦</span>
              <div className="flex-1">
                <h3 className="text-lg font-black text-slate-900 mb-2">Platform Products</h3>
                <p className="text-sm text-slate-600 mb-4">Manage all product categories</p>
                <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm">
                  Explore <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </button>

          {/* Applications */}
          <button
            onClick={() => navigate('/applications')}
            className="bg-white rounded-[24px] p-6 border border-slate-200 hover:border-indigo-400 transition-all hover:shadow-lg text-left"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">📋</span>
              <div className="flex-1">
                <h3 className="text-lg font-black text-slate-900 mb-2">Applications</h3>
                <p className="text-sm text-slate-600 mb-4">Review bank & KYC applications</p>
                <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm">
                  Explore <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Tabs Navigation */}
      <div className="flex gap-4 border-b border-slate-200 bg-white rounded-t-[24px] p-6">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'analytics', label: 'Analytics' },
          { id: 'complaint-desk', label: 'Complaint Desk' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-bold rounded-[16px] transition-all ${
              activeTab === tab.id
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-10">
          {/* Ecosystem Chart - Full Width */}
          <div className="grid lg:grid-cols-1 gap-10">
            <EcosystemMixChart data={ECOSYSTEM_DATA} />
          </div>

          {/* Complaints Overview */}
          <div>
            <SectionCard title="Complaint Management Overview">
              <ComplaintsOverview complaints={COMPLAINTS_DATA} />
            </SectionCard>
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-10">
          {/* Growth Charts */}
          <UserGrowthChart data={USER_GROWTH_DATA} />

          <div className="grid lg:grid-cols-2 gap-10">
            <BankAdoptionChart data={BANK_ADOPTION} />
            <CibilDistributionChart data={CIBIL_DISTRIBUTION} />
          </div>
        </div>
      )}

      {/* Complaint Desk Tab */}
      {activeTab === 'complaint-desk' && (
        <ComplaintDesk />
      )}
    </div>
  );
};

export default AdminDashboard;
