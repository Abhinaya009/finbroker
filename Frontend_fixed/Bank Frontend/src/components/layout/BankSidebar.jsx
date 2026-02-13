import { NavLink, useNavigate } from 'react-router-dom';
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
  { label: 'Applications', to: '/applications', icon: BarChart3 },
  { label: 'Customers', to: '/customers', icon: Users },
  { label: 'Complaints', to: '/complaints', icon: MessageSquare },
  { label: 'Analytics', to: '/analytics/growth', icon: Settings },
];

const BankSidebar = () => {
  const navigate = useNavigate();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:w-72 bg-slate-900 text-white">
      <div onClick={() => navigate('/dashboard')}
        className="flex items-center gap-3 px-8 py-8 border-b border-white/10 cursor-pointer hover:bg-white/5 transition-colors">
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
      </div>
    </aside>
  );
};

export default BankSidebar;
