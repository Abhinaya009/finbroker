/**
 * Header Component
 * Navigation header with user menu
 */

import React, { useState, useRef, useEffect } from 'react';
import { Menu, User, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const displayName = user?.fullName || user?.name || 'User';
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const getInitials = (name) => {
    if (!name) return 'FB';
    return name.split(' ').map((part) => part[0]).join('').toUpperCase().substring(0, 2);
  };

  const userMenuRef = useRef(null);
  const userButtonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        userMenuOpen &&
        userMenuRef.current && !userMenuRef.current.contains(event.target) &&
        userButtonRef.current && !userButtonRef.current.contains(event.target)
      ) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [userMenuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const dropdownVariants = {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } },
    exit: { opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.15 } },
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left: Hamburger & Logo */}
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <Menu size={20} className="text-slate-600" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-lg flex items-center justify-center text-white font-bold">F</div>
            <h1 className="text-xl font-bold text-slate-900 hidden sm:block">FinBroker</h1>
          </div>
        </div>

        {/* Right: User Menu */}
        <div className="relative">
          <button
            ref={userButtonRef}
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 ${
              userMenuOpen ? 'bg-indigo-50 ring-2 ring-indigo-200' : 'hover:bg-slate-100'
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center ring-2 ring-white">
              {getInitials(displayName)}
            </div>
            <span className="text-sm font-semibold text-slate-900 hidden sm:block">{displayName}</span>
            <motion.svg className="w-4 h-4 text-slate-400" animate={{ rotate: userMenuOpen ? 180 : 0 }} transition={{ duration: 0.2 }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </button>

          <AnimatePresence>
            {userMenuOpen && (
              <motion.div ref={userMenuRef} variants={dropdownVariants} initial="hidden" animate="visible" exit="exit"
                className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden">
                {/* User Info */}
                <div className="p-5 border-b border-slate-100 bg-gradient-to-br from-indigo-50 to-purple-50">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-indigo-600 text-white text-base font-bold flex items-center justify-center ring-2 ring-white shadow-md">
                      {getInitials(displayName)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{displayName}</p>
                      <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  <button onClick={() => { navigate('/profile'); setUserMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center transition-colors">
                      <User size={16} className="text-slate-600 group-hover:text-indigo-600" />
                    </div>
                    <span>My Profile</span>
                  </button>
                </div>

                {/* Logout */}
                <div className="border-t border-slate-100 p-3 bg-slate-50">
                  <button onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors rounded-xl group">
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
    </header>
  );
};

export default Header;
