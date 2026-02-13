/**
 * ApplicationsContext - State management for bank applications
 * Handles CRUD operations, filtering, and notifications
 */

import { createContext, useContext, useState, useCallback } from 'react';

const ApplicationsContext = createContext();

export const useApplications = () => {
  const context = useContext(ApplicationsContext);
  if (!context) {
    throw new Error('useApplications must be used within ApplicationsProvider');
  }
  return context;
};

export const ApplicationsProvider = ({ children }) => {
  const [applications, setApplications] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    type: 'all',
    searchQuery: '',
    dateRange: null,
  });

  // Add notification
  const addNotification = useCallback((message, type = 'success', duration = 5000) => {
    const id = Date.now();
    const notification = { id, message, type };
    setNotifications((prev) => [...prev, notification]);

    if (duration) {
      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      }, duration);
    }
  }, []);

  // Update application status
  const updateApplicationStatus = useCallback(
    (applicationId, newStatus, notes = '') => {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === applicationId
            ? {
                ...app,
                status: newStatus,
                lastUpdated: new Date().toISOString(),
                auditTrail: [
                  ...app.auditTrail,
                  {
                    action: `Status changed to ${newStatus}`,
                    timestamp: new Date().toISOString(),
                    actor: 'Current User',
                    notes,
                  },
                ],
              }
            : app
        )
      );

      addNotification(`Application ${newStatus}`, 'success');
    },
    [addNotification]
  );

  // Request more information
  const requestMoreInfo = useCallback(
    (applicationId, infoRequested) => {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === applicationId
            ? {
                ...app,
                status: 'info_requested',
                lastUpdated: new Date().toISOString(),
                auditTrail: [
                  ...app.auditTrail,
                  {
                    action: 'More information requested',
                    timestamp: new Date().toISOString(),
                    actor: 'Current User',
                    notes: infoRequested,
                  },
                ],
              }
            : app
        )
      );

      addNotification('Information request sent to applicant', 'info');
    },
    [addNotification]
  );

  // Add audit log entry
  const addAuditEntry = useCallback((applicationId, action, notes = '') => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId
          ? {
              ...app,
              auditTrail: [
                ...app.auditTrail,
                {
                  action,
                  timestamp: new Date().toISOString(),
                  actor: 'Current User',
                  notes,
                },
              ],
            }
          : app
      )
    );
  }, []);

  // Filter applications
  const filteredApplications = applications.filter((app) => {
    if (filters.status !== 'all' && app.status !== filters.status) return false;
    if (filters.type !== 'all' && app.type !== filters.type) return false;

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      return (
        app.id.toLowerCase().includes(query) ||
        app.userName.toLowerCase().includes(query) ||
        app.userEmail.toLowerCase().includes(query)
      );
    }

    return true;
  });

  const value = {
    applications,
    setApplications,
    filteredApplications,
    notifications,
    addNotification,
    selectedApplication,
    setSelectedApplication,
    updateApplicationStatus,
    requestMoreInfo,
    addAuditEntry,
    filters,
    setFilters,
  };

  return (
    <ApplicationsContext.Provider value={value}>
      {children}
    </ApplicationsContext.Provider>
  );
};
