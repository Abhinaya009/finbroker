import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const adminId = localStorage.getItem('adminEmail') || localStorage.getItem('adminId') || 'Admin';
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('adminId');
    localStorage.removeItem('adminEmail');
    navigate('/login', { replace: true });
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo/Brand */}
        <div 
          onClick={() => navigate('/dashboard')} 
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-blue-600 rounded-[8px] flex items-center justify-center shadow-md">
            <span className="text-white font-black text-lg">FB</span>
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-900">FinBroker</h2>
            <p className="text-xs text-slate-500">Admin Portal</p>
          </div>
        </div>

        {/* Profile Menu */}
        <div className="relative">
          <button
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-blue-600 rounded-full flex items-center justify-center shadow-md">
              <User size={16} className="text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-900">{adminId}</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <ChevronDown 
              size={16} 
              className={`text-slate-600 transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Dropdown Menu */}
          {isProfileMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-[12px] shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
              {/* Profile Info */}
              <div className="px-4 py-3 bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-slate-200">
                <p className="text-xs text-slate-600">Logged in as</p>
                <p className="text-sm font-bold text-slate-900">{adminId}</p>
              </div>

              {/* Menu Items */}
              <div className="py-2">
                <button
                  onClick={() => {
                    navigate('/profile');
                    setIsProfileMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-100 flex items-center gap-3 transition-colors"
                >
                  <User size={16} className="text-indigo-500" />
                  View Profile
                </button>

                <div className="my-2 h-px bg-slate-200"></div>

                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-sm font-semibold text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Close menu when clicking outside */}
      {isProfileMenuOpen && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => setIsProfileMenuOpen(false)}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;
