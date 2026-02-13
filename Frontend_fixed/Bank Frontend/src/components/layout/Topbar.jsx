import { Bell, ChevronDown, Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { useNavigate } from 'react-router-dom';

const Topbar = ({ title }) => {
  const { user, role, login, logout } = useAuth();
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-20 bg-slate-50/90 backdrop-blur border-b border-slate-200">
      <div className="flex flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">{role} workspace</p>
          <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <Search size={16} className="text-slate-400" />
            <input className="w-48 text-sm text-slate-600 outline-none" placeholder="Search services, tickets..." />
          </div>
          <div className="relative">
            <button className="relative h-11 w-11 rounded-2xl border border-slate-200 bg-white shadow-sm flex items-center justify-center">
              <Bell size={18} className="text-slate-500" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-semibold text-white">
                  {unreadCount}
                </span>
              )}
            </button>
            <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-slate-200 bg-white shadow-xl">
              <div className="border-b border-slate-100 px-4 py-3 text-sm font-semibold text-slate-700">
                Notifications
              </div>
              <div className="max-h-72 overflow-auto">
                {notifications.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      markAsRead(item.id);
                      navigate(item.route);
                    }}
                    className={`w-full px-4 py-3 text-left transition hover:bg-slate-50 ${
                      item.read ? 'bg-white' : 'bg-indigo-50/40'
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500 mt-1">{item.message}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sm font-semibold text-white">
              {user.name
                .split(' ')
                .map((chunk) => chunk[0])
                .join('')}
            </span>
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500">Role: {role}</p>
            </div>
            <ChevronDown size={16} className="text-slate-400" />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => login('ADMIN')}
              className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                role === 'ADMIN' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              Admin
            </button>
            <button
              onClick={() => login('BANK')}
              className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                role === 'BANK' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              Bank
            </button>
            <button
              onClick={() => login('SUPPORT')}
              className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                role === 'SUPPORT' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              Support
            </button>
            <button
              onClick={logout}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
