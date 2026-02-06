/**
 * ServiceDetailPage - Full detail view for a specific service
 */

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  TrendingUp, 
  Users, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Star,
  ToggleLeft,
  ToggleRight,
  Activity,
  DollarSign,
  Archive,
  RotateCcw
} from 'lucide-react';
import BankAppShell from '../../components/layout/BankAppShell';
import EditServiceModal from '../../components/services/EditServiceModal';
import ConfirmDeactivateModal from '../../components/services/ConfirmDeactivateModal';
import { useServices } from '../../context/ServicesContext';
import {
  SERVICE_STATUS,
  getInterestRateColor,
  getAdoptionPercentage,
  getApprovalRateColor,
} from '../../data/servicesData';

const ServiceDetailPage = () => {
  const { category, serviceId } = useParams();
  const navigate = useNavigate();
  const { getServiceById, categories, updateService, toggleServiceStatus, deactivateService, reactivateService } = useServices();
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeactivateModalOpen, setIsDeactivateModalOpen] = useState(false);
  const [deactivateAction, setDeactivateAction] = useState('deactivate');

  const service = getServiceById(serviceId);

  if (!service) {
    return (
      <BankAppShell>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Service not found</h2>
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

  const categoryConfig = categories[service.category];
  const statusConfig = SERVICE_STATUS[service.status];
  const adoptionPercentage = getAdoptionPercentage(service.adoptionUsers, service.totalCapacity);
  const interestRateColor = getInterestRateColor(service.interestRate, service.category);
  const approvalRateColor = getApprovalRateColor(service.approvalRate);

  const handleUpdateService = (updatedService) => {
    updateService(updatedService.id, updatedService);
    setIsEditModalOpen(false);
  };

  const handleToggleStatus = () => {
    toggleServiceStatus(service.id);
  };

  const handleDeactivate = () => {
    setDeactivateAction('deactivate');
    setIsDeactivateModalOpen(true);
  };

  const handleReactivate = () => {
    setDeactivateAction('reactivate');
    setIsDeactivateModalOpen(true);
  };

  const handleConfirmDeactivate = () => {
    if (deactivateAction === 'deactivate') {
      deactivateService(service.id, 'Manual deactivation from service detail page');
    } else {
      reactivateService(service.id);
    }
  };

  const isInactive = service.status === 'INACTIVE';

  return (
    <BankAppShell>
      <div className="space-y-6">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(`/services/${category}`)}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border ${categoryConfig.color}`}
              >
                {categoryConfig.icon} {categoryConfig.label}
              </span>
              <span className="text-xs font-semibold text-slate-400">{service.id}</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900">{service.serviceName}</h1>
          </div>
        </div>

        {/* Quick Actions Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Status Badge */}
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${statusConfig.bgColor} ${statusConfig.color}`}
              >
                <span className={`h-2 w-2 rounded-full ${statusConfig.dotColor} animate-pulse`} />
                <span className="text-sm font-bold">{statusConfig.label}</span>
              </div>
              
              {/* Last Updated */}
              <div className="text-sm text-slate-500">
                <span className="font-medium">Last updated:</span>{' '}
                <span className="font-semibold text-slate-700">
                  {new Date(service.lastUpdated).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              {!isInactive && (
                <button
                  onClick={handleToggleStatus}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border transition-all ${
                    service.status === 'LIVE'
                      ? 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      : 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                  }`}
                >
                  {service.status === 'LIVE' ? (
                    <>
                      <ToggleLeft size={16} />
                      Pause Service
                    </>
                  ) : (
                    <>
                      <ToggleRight size={16} />
                      Activate Service
                    </>
                  )}
                </button>
              )}
              
              {isInactive ? (
                <button
                  onClick={handleReactivate}
                  className="flex items-center gap-2 px-5 py-2 bg-green-600 text-white rounded-xl text-sm font-semibold hover:bg-green-700 transition-colors shadow-lg shadow-green-500/30"
                >
                  <RotateCcw size={16} />
                  Reactivate Service
                </button>
              ) : (
                <button
                  onClick={handleDeactivate}
                  className="flex items-center gap-2 px-5 py-2 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700 transition-colors shadow-lg shadow-red-500/30"
                >
                  <Archive size={16} />
                  Deactivate Service
                </button>
              )}
              
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="flex items-center gap-2 px-5 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30"
              >
                <Edit size={16} />
                Edit Service
              </button>
            </div>
          </div>
        </div>

        {/* Inactive Service Warning Banner */}
        {isInactive && (
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
                <Archive size={20} className="text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-red-900 mb-1">Service Deactivated</h3>
                <p className="text-sm text-red-700 mb-2">
                  This service is currently inactive and not accepting new applications. 
                  Existing {service.adoptionUsers.toLocaleString()} users retain full access.
                </p>
                {service.deactivatedAt && (
                  <p className="text-xs text-red-600">
                    <strong>Deactivated on:</strong> {new Date(service.deactivatedAt).toLocaleString()}
                  </p>
                )}
              </div>
              <button
                onClick={handleReactivate}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700 transition-colors"
              >
                <RotateCcw size={16} />
                Reactivate
              </button>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Key Metrics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance Metrics */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Activity size={20} className="text-indigo-600" />
                Performance Metrics
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {/* Interest Rate */}
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
                  <div className="flex items-center gap-2 text-xs text-indigo-600 mb-2 font-semibold">
                    <TrendingUp size={14} />
                    {service.category === 'SAVINGS' ? 'Yield Rate' : 'Interest Rate'}
                  </div>
                  <div className={`text-4xl font-bold ${interestRateColor} mb-1`}>
                    {service.interestRate}%
                  </div>
                  <div className="text-xs text-slate-500">
                    {service.category === 'SAVINGS' ? 'Per annum' : 'Reducing balance'}
                  </div>
                </div>

                {/* Approval Rate */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-100">
                  <div className="flex items-center gap-2 text-xs text-green-600 mb-2 font-semibold">
                    <CheckCircle size={14} />
                    Approval Rate
                  </div>
                  <div className={`text-4xl font-bold ${approvalRateColor} mb-1`}>
                    {service.approvalRate}%
                  </div>
                  <div className="text-xs text-slate-500">Last 30 days</div>
                </div>

                {/* Monthly Applications */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 border border-blue-100">
                  <div className="flex items-center gap-2 text-xs text-blue-600 mb-2 font-semibold">
                    <Users size={14} />
                    Monthly Applications
                  </div>
                  <div className="text-4xl font-bold text-blue-700 mb-1">
                    {service.performance.monthlyApplications.toLocaleString()}
                  </div>
                  <div className="text-xs text-slate-500">Current month</div>
                </div>

                {/* Customer Satisfaction */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5 border border-amber-100">
                  <div className="flex items-center gap-2 text-xs text-amber-600 mb-2 font-semibold">
                    <Star size={14} />
                    Satisfaction
                  </div>
                  <div className="text-4xl font-bold text-amber-600 mb-1">
                    {service.performance.customerSatisfaction}
                  </div>
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < service.performance.customerSatisfaction
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300'
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Adoption & Capacity */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Users size={20} className="text-indigo-600" />
                Adoption & Capacity
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 font-medium">Current Users</span>
                  <span className="text-2xl font-bold text-slate-900">
                    {service.adoptionUsers.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 font-medium">Total Capacity</span>
                  <span className="text-2xl font-bold text-slate-900">
                    {service.totalCapacity.toLocaleString()}
                  </span>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600 font-medium">Utilization</span>
                    <span
                      className={`text-lg font-bold ${
                        adoptionPercentage >= 90
                          ? 'text-red-600'
                          : adoptionPercentage >= 70
                          ? 'text-amber-600'
                          : 'text-indigo-600'
                      }`}
                    >
                      {adoptionPercentage}%
                    </span>
                  </div>
                  <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        adoptionPercentage >= 90
                          ? 'bg-red-500'
                          : adoptionPercentage >= 70
                          ? 'bg-amber-500'
                          : 'bg-indigo-500'
                      }`}
                      style={{ width: `${adoptionPercentage}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Tenure & Financial Info */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Clock size={20} className="text-indigo-600" />
                Tenure & Financial Info
              </h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-slate-500 mb-1 font-medium">Tenure</p>
                  <p className="text-lg font-bold text-slate-900">{service.tenure}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1 font-medium">Disbursement Time</p>
                  <p className="text-lg font-bold text-slate-900">
                    {service.performance.disbursementTime}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1 font-medium">Default Rate</p>
                  <p
                    className={`text-lg font-bold ${
                      service.performance.defaultRate <= 2
                        ? 'text-green-600'
                        : service.performance.defaultRate <= 4
                        ? 'text-amber-600'
                        : 'text-red-600'
                    }`}
                  >
                    {service.performance.defaultRate}%
                  </p>
                </div>
                {service.performance.averageTicketSize > 0 && (
                  <div>
                    <p className="text-xs text-slate-500 mb-1 font-medium">Avg. Ticket Size</p>
                    <p className="text-lg font-bold text-slate-900">
                      ₹{service.performance.averageTicketSize.toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Additional Info */}
          <div className="space-y-6">
            {/* Complaints */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900">Complaints</h2>
                {service.complaintsCount > 0 && (
                  <span className="px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-lg border border-red-200">
                    {service.complaintsCount} Active
                  </span>
                )}
              </div>
              {service.complaintsCount === 0 ? (
                <div className="text-center py-6">
                  <CheckCircle size={40} className="mx-auto text-green-500 mb-2" />
                  <p className="text-sm font-medium text-slate-600">No active complaints</p>
                  <p className="text-xs text-slate-400 mt-1">Service performing well</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-3 bg-red-50 rounded-xl border border-red-100">
                    <AlertTriangle size={16} className="text-red-600 flex-shrink-0" />
                    <span className="text-sm text-red-700 font-medium">
                      {service.complaintsCount} complaint{service.complaintsCount > 1 ? 's' : ''}{' '}
                      require attention
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Key Features */}
            {service.features && service.features.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Key Features</h2>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Eligibility Criteria */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Eligibility Criteria</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600 font-medium">Age Range</span>
                  <span className="text-sm font-bold text-slate-900">
                    {service.eligibility.minAge} - {service.eligibility.maxAge} years
                  </span>
                </div>
                {service.eligibility.minIncome > 0 && (
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="text-sm text-slate-600 font-medium">Min. Income</span>
                    <span className="text-sm font-bold text-slate-900">
                      ₹{service.eligibility.minIncome.toLocaleString()}/mo
                    </span>
                  </div>
                )}
                {service.eligibility.minCreditScore > 0 && (
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-slate-600 font-medium">Min. Credit Score</span>
                    <span className="text-sm font-bold text-slate-900">
                      {service.eligibility.minCreditScore}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Metadata */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Service Info</h2>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-2">
                  <span className="text-slate-500 font-medium">Service ID</span>
                  <span className="font-bold text-slate-700">{service.id}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500 font-medium">Created</span>
                  <span className="font-semibold text-slate-700">
                    {new Date(service.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500 font-medium">Last Updated</span>
                  <span className="font-semibold text-slate-700">
                    {new Date(service.lastUpdated).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Service Modal */}
      <EditServiceModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onUpdate={handleUpdateService}
        service={service}
      />

      {/* Deactivate/Reactivate Confirmation Modal */}
      <ConfirmDeactivateModal
        isOpen={isDeactivateModalOpen}
        onClose={() => setIsDeactivateModalOpen(false)}
        onConfirm={handleConfirmDeactivate}
        service={service}
        action={deactivateAction}
      />
    </BankAppShell>
  );
};

export default ServiceDetailPage;
