/**
 * CategoryServicesView - View all services within a specific category
 */

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Search, Plus, TrendingUp, Users, CheckCircle, AlertCircle } from 'lucide-react';
import BankAppShell from '../../components/layout/BankAppShell';
import ServiceCard from '../../components/services/ServiceCard';
import CreateServiceModal from '../../components/services/CreateServiceModal';
import { useServices } from '../../context/ServicesContext';

const CategoryServicesView = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const {
    services,
    categories,
    createService,
    toggleServiceStatus,
    openCreateModal,
    closeCreateModal,
    isModalOpen,
  } = useServices();

  const [searchTerm, setSearchTerm] = useState('');

  // Get category configuration
  const categoryConfig = categories[category];
  
  // Filter services by category
  const categoryServices = services.filter(s => s.category === category);
  
  // Apply search filter
  const filteredServices = searchTerm
    ? categoryServices.filter(service =>
        service.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.id.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : categoryServices;

  // Calculate statistics
  const liveServices = categoryServices.filter(s => s.status === 'LIVE').length;
  const pausedServices = categoryServices.filter(s => s.status === 'PAUSED').length;
  const totalAdoption = categoryServices.reduce((sum, s) => sum + s.adoptionUsers, 0);
  const avgApprovalRate = categoryServices.length > 0
    ? Math.round(categoryServices.reduce((sum, s) => sum + s.approvalRate, 0) / categoryServices.length)
    : 0;

  const handleServiceClick = (service) => {
    navigate(`/services/${category}/${service.id}`);
  };

  const handleCreateService = (serviceData) => {
    createService({ ...serviceData, category });
  };

  if (!categoryConfig) {
    return (
      <BankAppShell>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Category not found</h2>
          <button
            onClick={() => navigate('/services')}
            className="text-indigo-600 hover:text-indigo-700 font-semibold"
          >
            ← Back to Manage Services
          </button>
        </div>
      </BankAppShell>
    );
  }

  return (
    <BankAppShell>
      <div className="space-y-6">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/services')}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className={`h-12 w-12 rounded-2xl ${categoryConfig.color.replace('text-', 'bg-').replace('border-', 'bg-')}/10 flex items-center justify-center`}>
                <span className={`text-2xl ${categoryConfig.color}`}>
                  {categoryConfig.icon}
                </span>
              </div>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                  {categoryConfig.label}
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  {filteredServices.length} {filteredServices.length === 1 ? 'service' : 'services'} available
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 bg-indigo-600 text-white rounded-xl px-5 py-3 text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Plus size={18} />
            Add Service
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
            <p className="text-3xl font-bold text-slate-900">{categoryServices.length}</p>
            <p className="text-xs text-slate-500 mt-1">
              {liveServices} live · {pausedServices} paused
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
              {totalAdoption.toLocaleString()}
            </p>
            <p className="text-xs text-green-600 mt-1">Active users</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Avg Approval Rate
              </p>
              <CheckCircle size={16} className="text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-700">{avgApprovalRate}%</p>
            <p className="text-xs text-blue-600 mt-1">Category average</p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider">
                Capacity
              </p>
              <AlertCircle size={16} className="text-amber-600" />
            </div>
            <p className="text-3xl font-bold text-amber-700">
              {Math.round(categoryServices.reduce((sum, s) => 
                sum + (s.adoptionUsers / s.totalCapacity * 100), 0
              ) / categoryServices.length || 0)}%
            </p>
            <p className="text-xs text-amber-600 mt-1">Average utilization</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="relative">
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
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onClick={handleServiceClick}
                onToggleStatus={toggleServiceStatus}
              />
            ))}
          </div>
        ) : (
          // Empty State
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
            <div className="max-w-md mx-auto">
              <div className={`h-20 w-20 rounded-full ${categoryConfig.color.replace('text-', 'bg-').replace('border-', 'bg-')}/10 flex items-center justify-center mx-auto mb-4`}>
                <span className={`text-4xl ${categoryConfig.color}`}>
                  {categoryConfig.icon}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {searchTerm ? 'No services found' : `No ${categoryConfig.label.toLowerCase()} yet`}
              </h3>
              <p className="text-sm text-slate-500 mb-6">
                {searchTerm 
                  ? 'Try adjusting your search to find what you\'re looking for.'
                  : `Get started by creating your first ${categoryConfig.label.toLowerCase()} service.`
                }
              </p>
              {searchTerm ? (
                <button
                  onClick={() => setSearchTerm('')}
                  className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Clear Search
                </button>
              ) : (
                <button
                  onClick={openCreateModal}
                  className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Create Service
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Create Service Modal */}
      <CreateServiceModal
        isOpen={isModalOpen}
        onClose={closeCreateModal}
        onCreate={handleCreateService}
      />
    </BankAppShell>
  );
};

export default CategoryServicesView;
