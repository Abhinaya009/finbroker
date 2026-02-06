/**
 * Sidebar Component
 * Navigation sidebar with role-based menu items
 */

import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CreditCard,
  AlertCircle,
  Settings,
  LogOut,
  X,
  TrendingUp,
  Users,
  BarChart3,
  User,
  ShoppingBag,
  Lightbulb,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Define menu items based on user role
  const getMenuItems = () => {
    const baseItems = [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    ];

    if (user?.role === 'USER') {
      return [
        ...baseItems,
        { icon: Lightbulb, label: 'Recommendations', path: '/recommendations' },
        { icon: ShoppingBag, label: 'Marketplace', path: '/marketplace' },
        { icon: CreditCard, label: 'My Services', path: '/services' },
        { icon: TrendingUp, label: 'CIBIL Score', path: '/cibil-details' },
        { icon: User, label: 'My Profile', path: '/profile' },
        { icon: AlertCircle, label: 'Complaints', path: '/complaints' },
      ];
    }

    if (user?.role === 'BANK') {
      return [
        ...baseItems,
        { icon: CreditCard, label: 'My Services', path: '/bank/services' },
        { icon: Users, label: 'Users', path: '/bank/users' },
        { icon: AlertCircle, label: 'Complaints', path: '/bank/complaints' },
        { icon: BarChart3, label: 'Analytics', path: '/bank/analytics' },
        { icon: Settings, label: 'Settings', path: '/bank/settings' },
      ];
    }

    if (user?.role === 'ADMIN') {
      return [
        ...baseItems,
        { icon: Users, label: 'Users', path: '/admin/users' },
        { icon: BarChart3, label: 'Banks', path: '/admin/banks' },
        { icon: CreditCard, label: 'Services', path: '/admin/services' },
        { icon: AlertCircle, label: 'Complaints', path: '/admin/complaints' },
        { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
        { icon: Settings, label: 'Settings', path: '/admin/settings' },
      ];
    }

    return baseItems;
  };

  const menuItems = getMenuItems();
  const isActive = (path) => location.pathname === path;

  const handleNavigation = (path) => {
    navigate(path);
    if (window.innerWidth < 1024) {
      toggleSidebar();
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 shadow-lg z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Close Button for Mobile */}
        <div className="lg:hidden p-4 flex justify-end">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-slate-600" />
          </button>
        </div>

        {/* Logo Section */}
        <div className="px-6 py-4 border-b border-slate-200 hidden lg:block">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              F
            </div>
            <h2 className="text-xl font-bold text-slate-900">FinBroker</h2>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-200px)] lg:h-[calc(100vh-140px)]">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  active
                    ? 'bg-indigo-50 text-indigo-600 border border-indigo-200 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200 bg-white space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Offset for Desktop */}
      <div className="hidden lg:block w-64" />
    </>
  );
};

export default Sidebar;
