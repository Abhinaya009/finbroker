import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PageHeader,
  StatCard,
  SectionCard,
} from '../components/common';
import {
  STATS_CARDS_DATA,
} from '../data/dummyData';
import {
  fetchOnboardedBanks,
  fetchUsers,
  fetchAllBankServices,
  fetchPendingBanks,
  fetchApprovedBanks,
  fetchRejectedBanks,
  fetchPendingKyc,
  fetchApprovedKyc,
  fetchRejectedKyc,
  fetchServiceCategories,
  fetchServiceTypes,
} from '../services/api';
import { ChevronRight, RefreshCw } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';

const COLORS = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Counts for stat cards
  const [onboardedCount, setOnboardedCount] = useState(null);
  const [usersCount, setUsersCount] = useState(null);
  const [productsCount, setProductsCount] = useState(null);

  // Chart data
  const [bankStatusData, setBankStatusData] = useState([]);
  const [kycStatusData, setKycStatusData] = useState([]);
  const [servicesByBankData, setServicesByBankData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    const safe = async (fn) => {
      try { return await fn(); } catch (e) { console.error(e); return []; }
    };

    const loadAll = async () => {
      setLoading(true);

      const [
        onboarded, users, products,
        bankPending, bankApproved, bankRejected,
        kycPending, kycApproved, kycRejected,
        categories, allTypes,
      ] = await Promise.all([
        safe(fetchOnboardedBanks),
        safe(fetchUsers),
        safe(fetchAllBankServices),
        safe(fetchPendingBanks),
        safe(fetchApprovedBanks),
        safe(fetchRejectedBanks),
        safe(fetchPendingKyc),
        safe(fetchApprovedKyc),
        safe(fetchRejectedKyc),
        safe(fetchServiceCategories),
        safe(fetchServiceTypes),
      ]);

      // Stat cards
      setOnboardedCount(onboarded.length);
      setUsersCount(users.length);
      setProductsCount(products.length);

      // Bank application status chart
      setBankStatusData([
        { name: 'Pending', value: bankPending.length },
        { name: 'Approved', value: bankApproved.length },
        { name: 'Rejected', value: bankRejected.length },
      ]);

      // KYC status chart
      setKycStatusData([
        { name: 'Pending', value: kycPending.length },
        { name: 'Approved', value: kycApproved.length },
        { name: 'Rejected', value: kycRejected.length },
      ]);

      // Services per bank (bar chart)
      const bankServiceMap = {};
      products.forEach((svc) => {
        const name = svc.bankName || `Bank #${svc.bankId}`;
        bankServiceMap[name] = (bankServiceMap[name] || 0) + 1;
      });
      setServicesByBankData(
        Object.entries(bankServiceMap).map(([name, count]) => ({ name, services: count }))
      );

      // Service types per category (pie chart)
      const catMap = {};
      categories.forEach((c) => { catMap[c.categoryId] = c.name; });
      const catCount = {};
      allTypes.forEach((t) => {
        const catName = catMap[t.categoryId] || `Category #${t.categoryId}`;
        catCount[catName] = (catCount[catName] || 0) + 1;
      });
      setCategoryData(
        Object.entries(catCount).map(([name, value]) => ({ name, value }))
      );

      setLoading(false);
    };
    loadAll();
  }, []);

  // Build stat cards
  const statsCards = STATS_CARDS_DATA.map((stat) => {
    if (stat.title === 'Onboarded Banks') {
      return { ...stat, value: onboardedCount !== null ? String(onboardedCount) : '...', trend: null };
    }
    if (stat.title === 'Global Users') {
      return { ...stat, value: usersCount !== null ? String(usersCount) : '...', trend: null };
    }
    if (stat.title === 'Platform Products') {
      return { ...stat, value: productsCount !== null ? String(productsCount) : '...', trend: null };
    }
    return { ...stat, trend: null };
  });

  const STATUS_COLORS = ['#f59e0b', '#10b981', '#ef4444']; // Pending, Approved, Rejected

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <PageHeader
        title="Global Controller"
        description="Aggregated platform oversight and ecosystem monitoring."
      />

      {/* Stat Cards */}
      <section>
        <h2 className="text-lg font-black text-slate-900 mb-6">Platform Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => (
            <StatCard key={index} title={stat.title} value={stat.value} icon={stat.icon} color={stat.color} />
          ))}
        </div>
      </section>

      {/* Management Sections */}
      <section>
        <h2 className="text-lg font-black text-slate-900 mb-6">Management Sections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <button onClick={() => navigate('/onboarded-banks')}
            className="bg-white rounded-[24px] p-6 border border-slate-200 hover:border-indigo-400 transition-all hover:shadow-lg text-left">
            <div className="flex items-start gap-4">
              <span className="text-4xl">🏛️</span>
              <div className="flex-1">
                <h3 className="text-lg font-black text-slate-900 mb-2">Onboarded Banks</h3>
                <p className="text-sm text-slate-600 mb-4">View and manage all registered banks</p>
                <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm">Explore <ChevronRight size={16} /></div>
              </div>
            </div>
          </button>

          <button onClick={() => navigate('/applications')}
            className="bg-white rounded-[24px] p-6 border border-slate-200 hover:border-indigo-400 transition-all hover:shadow-lg text-left">
            <div className="flex items-start gap-4">
              <span className="text-4xl">📋</span>
              <div className="flex-1">
                <h3 className="text-lg font-black text-slate-900 mb-2">Applications</h3>
                <p className="text-sm text-slate-600 mb-4">Review bank & KYC applications</p>
                <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm">Explore <ChevronRight size={16} /></div>
              </div>
            </div>
          </button>

          <button onClick={() => navigate('/service-catalog')}
            className="bg-white rounded-[24px] p-6 border border-slate-200 hover:border-indigo-400 transition-all hover:shadow-lg text-left">
            <div className="flex items-start gap-4">
              <span className="text-4xl">📂</span>
              <div className="flex-1">
                <h3 className="text-lg font-black text-slate-900 mb-2">Service Catalog</h3>
                <p className="text-sm text-slate-600 mb-4">Manage categories & sub-types</p>
                <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm">Explore <ChevronRight size={16} /></div>
              </div>
            </div>
          </button>

          <button onClick={() => navigate('/complaints')}
            className="bg-white rounded-[24px] p-6 border border-slate-200 hover:border-indigo-400 transition-all hover:shadow-lg text-left">
            <div className="flex items-start gap-4">
              <span className="text-4xl">📝</span>
              <div className="flex-1">
                <h3 className="text-lg font-black text-slate-900 mb-2">Complaints</h3>
                <p className="text-sm text-slate-600 mb-4">View all user complaints</p>
                <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm">View <ChevronRight size={16} /></div>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Charts */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16">
          <RefreshCw size={40} className="text-indigo-500 animate-spin mb-4" />
          <p className="text-slate-600 font-semibold">Loading analytics...</p>
        </div>
      ) : (
        <section className="space-y-10">
          <h2 className="text-lg font-black text-slate-900">Platform Analytics</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bank Applications Status */}
            <SectionCard>
              <h3 className="text-base font-black text-slate-900 mb-4">Bank Applications</h3>
              {bankStatusData.every(d => d.value === 0) ? (
                <p className="text-sm text-slate-500 text-center py-8">No bank application data yet</p>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={bankStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={4} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                      {bankStatusData.map((_, i) => (
                        <Cell key={i} fill={STATUS_COLORS[i]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </SectionCard>

            {/* KYC Applications Status */}
            <SectionCard>
              <h3 className="text-base font-black text-slate-900 mb-4">KYC Applications</h3>
              {kycStatusData.every(d => d.value === 0) ? (
                <p className="text-sm text-slate-500 text-center py-8">No KYC application data yet</p>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={kycStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={4} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                      {kycStatusData.map((_, i) => (
                        <Cell key={i} fill={STATUS_COLORS[i]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </SectionCard>

            {/* Services per Bank */}
            <SectionCard>
              <h3 className="text-base font-black text-slate-900 mb-4">Services per Bank</h3>
              {servicesByBankData.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">No service data yet</p>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={servicesByBankData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="services" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </SectionCard>

            {/* Service Types by Category */}
            <SectionCard>
              <h3 className="text-base font-black text-slate-900 mb-4">Service Types by Category</h3>
              {categoryData.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">No category data yet</p>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" outerRadius={90} paddingAngle={4} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                      {categoryData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </SectionCard>
          </div>
        </section>
      )}
    </div>
  );
};

export default AdminDashboard;
