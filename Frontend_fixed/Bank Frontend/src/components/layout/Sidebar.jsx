import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  TrendingUp,
  FileText,
  Bell,
  PanelLeft,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Customers', to: '/customers', icon: Users },
  { label: 'Applications', to: '/applications', icon: FileText, badge: 5 },
  { label: 'Complaints', to: '/complaints', icon: MessageSquare, badge: 2 },
  { label: 'Growth Analytics', to: '/analytics/growth', icon: TrendingUp },
  { label: 'Notifications', to: '/notifications', icon: Bell },
];

const Sidebar = ({ collapsed, onToggle }) => {
  return (
    <aside
      className={`hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 bg-slate-900 text-white transition-all duration-300 ${
        collapsed ? 'lg:w-20' : 'lg:w-72'
      }`}
    >
      <div className="flex items-center justify-between gap-3 px-6 py-7 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
            <LayoutDashboard className="text-indigo-300" size={22} />
          </div>
          {!collapsed && (
            <div>
              <p className="text-lg font-semibold tracking-tight">FinBroker</p>
              <p className="text-xs text-slate-400 font-medium">Bank Console</p>
            </div>
          )}
        </div>
        <button
          onClick={onToggle}
          className="hidden lg:flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:bg-white/10"
        >
          <PanelLeft size={16} />
        </button>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-lg'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon size={18} />
                {!collapsed && item.label}
              </div>
              {!collapsed && item.badge ? (
                <span className="rounded-full bg-rose-500 px-2 py-0.5 text-xs font-semibold">
                  {item.badge}
                </span>
              ) : null}
            </NavLink>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="px-6 pb-6">
          <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
            <p className="text-sm font-semibold">SLA monitor</p>
            <p className="text-xs text-slate-400 mt-2">1 complaint near breach</p>
            <button className="mt-4 w-full rounded-xl bg-white text-slate-900 py-2 text-xs font-bold">
              Review queue
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
