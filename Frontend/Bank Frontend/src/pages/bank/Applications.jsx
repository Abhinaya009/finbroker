/**
 * Applications - Main page for bank applications management
 * Lists all applications with filtering and detailed view
 */

import { useState, useEffect } from 'react';
import { FileText, BarChart3 } from 'lucide-react';
import BankAppShell from '../../components/layout/BankAppShell';
import ApplicationsFilter from '../../components/applications/ApplicationsFilter';
import ApplicationsList from '../../components/applications/ApplicationsList';
import ApplicationDetails from '../../components/applications/ApplicationDetails';
import { NotificationContainer } from '../../components/applications/NotificationToast';
import { useApplications } from '../../context/ApplicationsContext';
import { mockApplications } from '../../data/applicationsData';

const Applications = () => {
  const [selectedApplicationId, setSelectedApplicationId] = useState(null);
  const { setApplications, applications, notifications, addNotification } = useApplications();

  // Initialize with mock data on first load
  useEffect(() => {
    if (applications.length === 0) {
      setApplications(mockApplications);
    }
  }, []);

  const handleSelectApplication = (id) => {
    setSelectedApplicationId(id);
  };

  const handleCloseDetails = () => {
    setSelectedApplicationId(null);
  };

  // Calculate statistics
  const stats = {
    total: applications.length,
    pending: applications.filter((app) => app.status === 'pending').length,
    approved: applications.filter((app) => app.status === 'approved').length,
    rejected: applications.filter((app) => app.status === 'rejected').length,
  };

  return (
    <BankAppShell>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Applications Management
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Manage and review customer bank account applications
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Applications */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Total Applications
              </p>
              <FileText size={20} className="text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-900">{stats.total}</p>
          </div>

          {/* Pending */}
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border border-yellow-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-yellow-700 uppercase tracking-wider">
                Pending Review
              </p>
              <BarChart3 size={20} className="text-yellow-600" />
            </div>
            <p className="text-3xl font-bold text-yellow-900">{stats.pending}</p>
          </div>

          {/* Approved */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-green-700 uppercase tracking-wider">
                Approved
              </p>
              <BarChart3 size={20} className="text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-900">{stats.approved}</p>
          </div>

          {/* Rejected */}
          <div className="bg-gradient-to-br from-red-50 to-rose-50 border border-red-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-red-700 uppercase tracking-wider">
                Rejected
              </p>
              <BarChart3 size={20} className="text-red-600" />
            </div>
            <p className="text-3xl font-bold text-red-900">{stats.rejected}</p>
          </div>
        </div>

        {/* Filters */}
        <ApplicationsFilter />

        {/* Applications List */}
        <ApplicationsList onSelectApplication={handleSelectApplication} />

        {/* Application Details Drawer */}
        {selectedApplicationId && (
          <ApplicationDetails
            applicationId={selectedApplicationId}
            onClose={handleCloseDetails}
          />
        )}

        {/* Notifications */}
        <NotificationContainer
          notifications={notifications}
          onClose={(id) => {
            // Notification auto-closes, this is optional for manual close
          }}
        />
      </div>
    </BankAppShell>
  );
};

export default Applications;
