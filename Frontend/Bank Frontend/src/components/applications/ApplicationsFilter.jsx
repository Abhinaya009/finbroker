/**
 * ApplicationsFilter - Filter and search controls for applications
 */

import { Search, Filter } from 'lucide-react';
import { useApplications } from '../../context/ApplicationsContext';

const ApplicationsFilter = () => {
  const { filters, setFilters } = useApplications();

  const handleSearchChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      searchQuery: e.target.value,
    }));
  };

  const handleStatusChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      status: e.target.value,
    }));
  };

  const handleTypeChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      type: e.target.value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      status: 'all',
      type: 'all',
      searchQuery: '',
      dateRange: null,
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      {/* Search Bar */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by name, ID, or email..."
            value={filters.searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Filter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Status Filter */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
          <select
            value={filters.status}
            onChange={handleStatusChange}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="admin_verified">Admin Verified</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="info_requested">Info Requested</option>
          </select>
        </div>

        {/* Type Filter */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Account Type</label>
          <select
            value={filters.type}
            onChange={handleTypeChange}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Types</option>
            <option value="savings">Savings Account</option>
            <option value="current">Current Account</option>
          </select>
        </div>

        {/* Reset Button */}
        <div className="flex items-end">
          <button
            onClick={resetFilters}
            className="w-full px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Active Filters Summary */}
      <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
        <Filter size={16} />
        <span>
          Showing results for:{' '}
          {filters.status !== 'all' && <span className="font-medium">{filters.status}</span>}
          {filters.type !== 'all' && (
            <span className="font-medium ml-2">{filters.type === 'savings' ? 'Savings' : 'Current'}</span>
          )}
          {filters.searchQuery && <span className="font-medium ml-2">"{filters.searchQuery}"</span>}
        </span>
      </div>
    </div>
  );
};

export default ApplicationsFilter;
