import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  BarChart3,
  MessageSquare,
  Settings,
  Landmark,
  CreditCard,
  Users,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Manage Services', to: '/services', icon: CreditCard },
  { label: 'Customer Insights', to: '/bank/customer-insights', icon: Users },
  { label: 'Applications', to: '/applications', icon: BarChart3 },
  { label: 'Complaints', to: '/complaints', icon: MessageSquare },
  { label: 'Analytics', to: '/analytics/growth', icon: Settings },
];

const BankSidebar = () => {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:w-72 bg-slate-900 text-white">
      <div className="flex items-center gap-3 px-8 py-8 border-b border-white/10">
        <div className="h-12 w-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
          <Landmark className="text-indigo-300" size={26} />
        </div>
        <div>
          <p className="text-xl font-semibold tracking-tight">FinBroker</p>
          <p className="text-xs text-slate-400 font-medium">Bank Workspace</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-lg'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="px-6 pb-8">
        <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
          <p className="text-sm font-semibold">Compliance status</p>
          <p className="text-xs text-slate-400 mt-2">All regulatory checks completed.</p>
          <button className="mt-4 w-full rounded-xl bg-white text-slate-900 py-2 text-xs font-bold">
            View Reports
          </button>
        </div>
      </div>
    </aside>
  );
};

export default BankSidebar;
