/**
 * Services Page - Service inventory and management by category
 */

import { useNavigate } from 'react-router-dom';
import { 
  CreditCard, 
  Wallet, 
  Banknote, 
  TrendingUp, 
  Plus, 
  ArrowRight,
  Activity,
  PauseCircle,
  CheckCircle
} from 'lucide-react';
import BankAppShell from '../../components/layout/BankAppShell';
import { useServices } from '../../context/ServicesContext';

const CATEGORIES = [
  { 
    id: 'LOAN', 
    label: 'Loans', 
    icon: Banknote, 
    color: 'bg-blue-500', 
    gradient: 'from-blue-500 to-blue-600',
    lightColor: 'bg-blue-50', 
    textColor: 'text-blue-700',
    borderColor: 'border-blue-100',
    description: 'Personal, home, and business financing options' 
  },
  { 
    id: 'CREDIT_CARD', 
    label: 'Credit Cards', 
    icon: CreditCard, 
    color: 'bg-purple-500', 
    gradient: 'from-purple-500 to-purple-600',
    lightColor: 'bg-purple-50', 
    textColor: 'text-purple-700',
    borderColor: 'border-purple-100',
    description: 'Premium, rewards, and travel credit cards' 
  },
  { 
    id: 'SAVINGS', 
    label: 'Savings', 
    icon: Wallet, 
    color: 'bg-emerald-500', 
    gradient: 'from-emerald-500 to-emerald-600',
    lightColor: 'bg-emerald-50', 
    textColor: 'text-emerald-700',
    borderColor: 'border-emerald-100',
    description: 'Savings accounts, fixed deposits, and recurring deposits' 
  },
  { 
    id: 'INVESTMENT', 
    label: 'Investments', 
    icon: TrendingUp, 
    color: 'bg-amber-500', 
    gradient: 'from-amber-500 to-amber-600',
    lightColor: 'bg-amber-50', 
    textColor: 'text-amber-700',
    borderColor: 'border-amber-100',
    description: 'Mutual funds, stocks, bonds, and SIPs' 
  },
];

const Services = () => {
  const navigate = useNavigate();
  const { services, getStatistics } = useServices();

  const globalStats = getStatistics();

  const getCategoryStats = (categoryId) => {
    const categoryServices = services.filter(s => s.category === categoryId);
    return {
      total: categoryServices.length,
      active: categoryServices.filter(s => s.status === 'LIVE').length,
      paused: categoryServices.filter(s => s.status === 'PAUSED').length,
      adoption: categoryServices.reduce((sum, s) => sum + (s.adoptionUsers || 0), 0)
    };
  };

  return (
    <BankAppShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Manage Services
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Organize and manage your financial product offerings by category
            </p>
          </div>
          <button
            onClick={() => navigate('/services/new')}
            className="flex items-center gap-2 bg-slate-900 text-white rounded-xl px-5 py-2.5 text-sm font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20"
          >
            <Plus size={18} />
            Add New Service
          </button>
        </div>

        {/* Global Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Active Services</p>
              <p className="text-3xl font-bold text-slate-900 mt-1">{globalStats.liveServices}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
              <Activity size={20} className="text-slate-600" />
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total User Adoption</p>
              <p className="text-3xl font-bold text-slate-900 mt-1">{globalStats.totalAdoption.toLocaleString()}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
              <TrendingUp size={20} className="text-slate-600" />
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg. Approval Rate</p>
              <p className="text-3xl font-bold text-slate-900 mt-1">{globalStats.averageApprovalRate}%</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
              <CheckCircle size={20} className="text-slate-600" />
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-4">Service Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((category) => {
              const stats = getCategoryStats(category.id);
              const Icon = category.icon;
              
              return (
                <div 
                  key={category.id} 
                  onClick={() => navigate(`/services/${category.id}`)}
                  className={`group bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden`}
                >
                  <div className={`absolute top-0 right-0 p-24 -mr-8 -mt-8 rounded-full opacity-[0.03] ${category.color} pointer-events-none transition-transform group-hover:scale-110 duration-500`} />
                  
                  <div className="flex items-start justify-between mb-6 relative">
                    <div className={`h-12 w-12 rounded-xl ${category.lightColor} flex items-center justify-center`}>
                      <Icon size={24} className={category.textColor} />
                    </div>
                    <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity -mr-2 -mt-2">
                       <ArrowRight size={16} className="text-slate-400" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-1 relative">{category.label}</h3>
                  <p className="text-xs text-slate-500 mb-6 h-8 line-clamp-2 relative">{category.description}</p>

                  <div className="flex items-center gap-4 pt-4 border-t border-slate-100 relative">
                    <div>
                      <span className="text-2xl font-bold text-slate-900">{stats.total}</span>
                      <span className="text-xs text-slate-500 ml-1">Services</span>
                    </div>
                    <div className="h-8 w-px bg-slate-200 mx-auto" />
                    <div className="flex flex-col text-xs font-medium">
                      <span className="text-emerald-600 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {stats.active} Active
                      </span>
                      <span className="text-amber-600 flex items-center gap-1 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        {stats.paused} Paused
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </BankAppShell>
  );
};

export default Services;
