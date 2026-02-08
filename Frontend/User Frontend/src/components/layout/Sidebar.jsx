/**
 * Sidebar Component
 * Navigation sidebar with role-based menu items
 */

import React from 'react';
import { motion } from 'framer-motion';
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
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-[#E7E2D8] via-[#120091]/12 to-[#E7E2D8] border-r border-[#043730]/10 shadow-[0_20px_60px_rgba(4,55,48,0.12)] z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Close Button for Mobile */}
        <div className="lg:hidden p-4 flex justify-end">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-white/70 rounded-lg transition-colors"
          >
            <X size={20} className="text-[#6C707B]" />
          </button>
        </div>

        {/* Logo Section */}
        <div className="px-6 py-5 border-b border-[#043730]/10 hidden lg:block">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#043730] rounded-xl flex items-center justify-center text-white font-bold text-lg">
              FB
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6C707B]">FinBroker</p>
              <h2 className="text-lg font-semibold text-[#043730]">Client Workspace</h2>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-200px)] lg:h-[calc(100vh-160px)]">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`relative w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  active
                    ? 'text-[#043730]'
                    : 'text-[#6C707B] hover:text-[#043730]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl bg-white shadow-sm border border-[#043730]/10"
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-3">
                  <Icon size={20} />
                  <span className="text-sm font-medium">{item.label}</span>
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#043730]/10 bg-[#E7E2D8]/90 backdrop-blur-sm space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-[#EE5B47] hover:bg-white/70 rounded-xl transition-colors text-sm font-semibold"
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
