/**
 * Notifications Page
 * View all user notifications
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { CheckCircle, TrendingUp, CreditCard, Bell } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '../../../constants/mockData';

const NotificationsPage = () => {
  const navigate = useNavigate();

  const getNotificationIcon = (type) => {
    if (type === 'success') return <CheckCircle size={20} className="text-emerald-500" />;
    if (type === 'trend') return <TrendingUp size={20} className="text-indigo-500" />;
    return <CreditCard size={20} className="text-amber-500" />;
  };

  const handleNotificationClick = (notification) => {
    if (notification.route) {
      navigate(notification.route, notification.serviceId ? { state: { serviceId: notification.serviceId } } : undefined);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-8 pb-20">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Notifications</h1>
            <p className="text-slate-500 mt-2">All updates related to your services and account</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center">
            <Bell size={24} className="text-indigo-600" />
          </div>
        </header>

        <div className="bg-white rounded-3xl border-2 border-slate-200 overflow-hidden">
          {MOCK_NOTIFICATIONS.length === 0 ? (
            <div className="py-16 text-center">
              <Bell size={40} className="text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 font-semibold">No notifications yet</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {MOCK_NOTIFICATIONS.map((notification) => (
                <button
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={`w-full text-left p-6 flex items-start gap-4 hover:bg-slate-50 transition-colors ${
                    notification.unread ? 'bg-indigo-50/30' : ''
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center flex-shrink-0">
                    {getNotificationIcon(notification.iconType)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-bold text-slate-900">{notification.title}</h3>
                        <p className="text-sm text-slate-600 mt-1">{notification.message}</p>
                      </div>
                      <span className="text-xs text-slate-400 font-semibold whitespace-nowrap">
                        {notification.time}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default NotificationsPage;
