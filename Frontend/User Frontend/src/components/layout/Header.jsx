/**
 * Header Component
 * Main navigation header with user menu and branding
 */

import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Bell, User, LogOut, CheckCircle, TrendingUp, CreditCard } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_NOTIFICATIONS } from '../../constants/mockData';

const Header = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const displayName = user?.fullName || user?.name || 'User';
  const profileImage = user?.profileImageUrl || user?.profileImage || '';
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const getInitials = (name) => {
    if (!name) return 'FB';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };
  
  const userMenuRef = useRef(null);
  const notificationRef = useRef(null);
  const userButtonRef = useRef(null);
  const notificationButtonRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if click is outside notification dropdown
      if (
        notificationOpen &&
        notificationRef.current &&
        !notificationRef.current.contains(event.target) &&
        notificationButtonRef.current &&
        !notificationButtonRef.current.contains(event.target)
      ) {
        setNotificationOpen(false);
      }

      // Check if click is outside user menu dropdown
      if (
        userMenuOpen &&
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target) &&
        userButtonRef.current &&
        !userButtonRef.current.contains(event.target)
      ) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [notificationOpen, userMenuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNavigate = (path) => {
    navigate(path);
    setUserMenuOpen(false);
  };

  const handleNotificationClick = () => {
    setNotificationOpen(!notificationOpen);
    if (!notificationOpen) {
      setUserMenuOpen(false); // Close user menu when opening notifications
    }
  };

  const handleUserMenuClick = () => {
    setUserMenuOpen(!userMenuOpen);
    if (!userMenuOpen) {
      setNotificationOpen(false); // Close notifications when opening user menu
    }
  };

  // Dropdown animation variants
  const dropdownVariants = {
    hidden: {
      opacity: 0,
      scale: 0.95,
      y: -10,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: -10,
      transition: {
        duration: 0.15,
        ease: [0.4, 0, 1, 1],
      },
    },
  };

  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const getNotificationIcon = (type) => {
    if (type === 'success') return <CheckCircle size={18} className="text-emerald-500" />;
    if (type === 'trend') return <TrendingUp size={18} className="text-indigo-500" />;
    return <CreditCard size={18} className="text-amber-500" />;
  };

  const handleNotificationNavigate = (notification) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === notification.id ? { ...item, unread: false } : item
      )
    );
    if (notification.route) {
      navigate(notification.route, notification.serviceId ? { state: { serviceId: notification.serviceId } } : undefined);
    }
    setNotificationOpen(false);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left: Hamburger & Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Menu size={20} className="text-slate-600" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-lg flex items-center justify-center text-white font-bold">
              F
            </div>
            <h1 className="text-xl font-bold text-slate-900 hidden sm:block">FinBroker</h1>
          </div>
        </div>

        {/* Right: Notifications & User Menu */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <div className="relative">
            <button
              ref={notificationButtonRef}
              onClick={handleNotificationClick}
              className={`relative p-2 rounded-xl transition-all duration-200 ${
                notificationOpen
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'hover:bg-slate-100 text-slate-600'
              }`}
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {notificationOpen && (
                <motion.div
                  ref={notificationRef}
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute right-0 mt-3 w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden"
                >
                  {/* Header */}
                  <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-purple-50">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-slate-900 text-lg">Notifications</h3>
                      {unreadCount > 0 && (
                        <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full">
                          {unreadCount} New
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">Stay updated with your financial activities</p>
                  </div>

                  {/* Notifications List */}
                  <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                    {notifications.map((notification, index) => (
                      <motion.div
                        key={notification.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`p-4 hover:bg-slate-50 cursor-pointer transition-colors relative ${
                          notification.unread ? 'bg-indigo-50/30' : ''
                        }`}
                        onClick={() => handleNotificationNavigate(notification)}
                      >
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                            {getNotificationIcon(notification.iconType)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-bold text-slate-900 leading-tight">
                                {notification.title}
                              </p>
                              {notification.unread && (
                                <span className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0 mt-1" />
                              )}
                            </div>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              {notification.message}
                            </p>
                            <span className="text-xs text-slate-400 mt-2 block font-medium">
                              {notification.time}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="p-3 border-t border-slate-100 bg-slate-50">
                    <button
                      onClick={() => {
                        navigate('/notifications');
                        setNotificationOpen(false);
                      }}
                      className="w-full text-center text-sm font-bold text-indigo-600 hover:text-indigo-700 py-2 rounded-lg hover:bg-indigo-50 transition-colors"
                    >
                      View All Notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              ref={userButtonRef}
              onClick={handleUserMenuClick}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 ${
                userMenuOpen
                  ? 'bg-indigo-50 ring-2 ring-indigo-200'
                  : 'hover:bg-slate-100'
              }`}
            >
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-8 h-8 rounded-full ring-2 ring-white object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center ring-2 ring-white">
                  {getInitials(displayName)}
                </div>
              )}
              <span className="text-sm font-semibold text-slate-900 hidden sm:block">
                {displayName}
              </span>
              <motion.svg
                className="w-4 h-4 text-slate-400"
                animate={{ rotate: userMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </motion.svg>
            </button>

            <AnimatePresence>
              {userMenuOpen && (
                <motion.div
                  ref={userMenuRef}
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden"
                >
                  {/* User Info Header */}
                  <div className="p-5 border-b border-slate-100 bg-gradient-to-br from-indigo-50 to-purple-50">
                    <div className="flex items-center gap-3">
                        {profileImage ? (
                          <img
                            src={profileImage}
                            alt="Profile"
                            className="w-12 h-12 rounded-full ring-2 ring-white shadow-md object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-indigo-600 text-white text-base font-bold flex items-center justify-center ring-2 ring-white shadow-md">
                            {getInitials(displayName)}
                          </div>
                        )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{displayName}</p>
                        <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="py-2">
                    <button
                      onClick={() => handleNavigate('/profile')}
                      className="w-full flex items-center gap-3 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center transition-colors">
                        <User size={16} className="text-slate-600 group-hover:text-indigo-600" />
                      </div>
                      <span>My Profile</span>
                    </button>
                  </div>

                  {/* Logout */}
                  <div className="border-t border-slate-100 p-3 bg-slate-50">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors rounded-xl group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-red-50 group-hover:bg-red-100 flex items-center justify-center transition-colors">
                        <LogOut size={16} className="text-red-600" />
                      </div>
                      <span>Logout</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
