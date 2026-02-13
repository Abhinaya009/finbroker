import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  // Initialize with mock notifications
  useEffect(() => {
    const mockNotifications = [
      {
        id: 'notif-1',
        type: 'complaint',
        title: 'High Priority Complaint',
        message: 'CMP-2098: Interest rate calculation error requires immediate action',
        timestamp: new Date(Date.now() - 5 * 60000),
        read: false,
        priority: 'high',
        link: '/complaints',
        icon: 'AlertTriangle',
      },
      {
        id: 'notif-2',
        type: 'complaint',
        title: 'SLA Risk Alert',
        message: 'CMP-2144 credit limit issue approaching SLA deadline',
        timestamp: new Date(Date.now() - 15 * 60000),
        read: false,
        priority: 'high',
        link: '/complaints',
        icon: 'Clock',
      },
      {
        id: 'notif-3',
        type: 'application',
        title: 'New Applications',
        message: '12 new loan applications received today',
        timestamp: new Date(Date.now() - 30 * 60000),
        read: false,
        priority: 'medium',
        link: '/applications',
        icon: 'FileText',
      },
      {
        id: 'notif-4',
        type: 'service',
        title: 'Service Update',
        message: 'Personal Loan Express now available in 5 new regions',
        timestamp: new Date(Date.now() - 1 * 60 * 60000),
        read: false,
        priority: 'medium',
        link: '/services',
        icon: 'Briefcase',
      },
      {
        id: 'notif-5',
        type: 'analytics',
        title: 'Analytics Alert',
        message: 'Customer adoption rate increased by 8% this week',
        timestamp: new Date(Date.now() - 2 * 60 * 60000),
        read: true,
        priority: 'low',
        link: '/analytics/growth',
        icon: 'TrendingUp',
      },
      {
        id: 'notif-6',
        type: 'system',
        title: 'System Maintenance',
        message: 'Scheduled maintenance completed successfully',
        timestamp: new Date(Date.now() - 3 * 60 * 60000),
        read: true,
        priority: 'low',
        link: '/dashboard',
        icon: 'Settings',
      },
    ];
    setNotifications(mockNotifications);
  }, []);

  const markAsRead = useCallback((notificationId) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) =>
      prev.map((notif) => ({ ...notif, read: true }))
    );
  }, []);

  const deleteNotification = useCallback((notificationId) => {
    setNotifications((prev) =>
      prev.filter((notif) => notif.id !== notificationId)
    );
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Sort notifications: unread first, then by priority, then by timestamp
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  const sortedNotifications = [...notifications].sort((a, b) => {
    if (a.read !== b.read) return a.read ? 1 : -1;
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return b.timestamp - a.timestamp;
  });

  return (
    <NotificationContext.Provider
      value={{
        notifications: sortedNotifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        deleteNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};
