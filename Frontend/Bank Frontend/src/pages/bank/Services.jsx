/**
 * Services Page - Main services inventory page with search, filters, and grid view
 */

import { useState } from 'react';
import { Plus, Search, Filter, TrendingUp, Users, CheckCircle, AlertCircle } from 'lucide-react';
import BankAppShell from '../../components/layout/BankAppShell';
import ServiceCard from '../../components/services/ServiceCard';
import ServiceDetailsDrawer from '../../components/services/ServiceDetailsDrawer';
import CreateServiceModal from '../../components/services/CreateServiceModal';
import { useServices } from '../../context/ServicesContext';
import { SERVICE_CATEGORIES } from '../../data/servicesData';

const Services = () => {
  const {
    services,
    selectedService,
    isDrawerOpen,
    isModalOpen,
    searchServices,
    createService,
    toggleServiceStatus,
    openServiceDrawer,
    closeServiceDrawer,
    openCreateModal,
    closeCreateModal,
    getStatistics,
  } = useServices();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  // Get filtered services
  const filteredServices = searchServices(searchTerm, categoryFilter);

  // Get statistics
  const stats = getStatistics();

  const handleCreateService = (serviceData) => {
    createService(serviceData);
  };

  const handleEditService = (service) => {
    console.log('Edit service:', service.id);
    // Add edit functionality here
  };

  return (
    <BankAppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Service Offerings
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Showing services for your bank · {filteredServices.length} total
            </p>
          </div>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 bg-indigo-600 text-white rounded-xl px-5 py-3 text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Plus size={18} />
            Create New Service
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Services
              </p>
              <TrendingUp size={16} className="text-indigo-500" />
            </div>
            <p className="text-3xl font-bold text-slate-900">{stats.totalServices}</p>
            <p className="text-xs text-slate-500 mt-1">
              {stats.liveServices} live · {stats.pausedServices} paused
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-green-700 uppercase tracking-wider">
                Total Adoption
              </p>
              <Users size={16} className="text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-700">
              {stats.totalAdoption.toLocaleString()}
            </p>
            <p className="text-xs text-green-600 mt-1">Active users across all services</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Avg Approval Rate
              </p>
              <CheckCircle size={16} className="text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-700">{stats.averageApprovalRate}%</p>
            <p className="text-xs text-blue-600 mt-1">Overall service performance</p>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-red-700 uppercase tracking-wider">
                Active Complaints
              </p>
              <AlertCircle size={16} className="text-red-600" />
            </div>
            <p className="text-3xl font-bold text-red-700">{stats.totalComplaints}</p>
            <p className="text-xs text-red-600 mt-1">Require attention</p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search services by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="relative min-w-[220px]">
              <Filter
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={18}
              />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none bg-white cursor-pointer"
              >
                <option value="ALL">All Categories</option>
                {Object.entries(SERVICE_CATEGORIES).map(([key, config]) => (
                  <option key={key} value={key}>
                    {config.icon} {config.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onClick={openServiceDrawer}
                onToggleStatus={toggleServiceStatus}
              />
            ))}
          </div>
        ) : (
          // Empty State
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
            <div className="max-w-md mx-auto">
              <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                <Search size={32} className="text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">No services found</h3>
              <p className="text-sm text-slate-500 mb-6">
                Try adjusting your search or filters to find what you're looking for.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('ALL');
                }}
                className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Service Details Drawer */}
      <ServiceDetailsDrawer
        service={selectedService}
        isOpen={isDrawerOpen}
        onClose={closeServiceDrawer}
        onEdit={handleEditService}
      />

      {/* Create Service Modal */}
      <CreateServiceModal
        isOpen={isModalOpen}
        onClose={closeCreateModal}
        onCreate={handleCreateService}
      />
    </BankAppShell>
  );
};

export default Services;
