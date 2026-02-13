/**
 * ServiceDetailsDrawer - Right-side drawer showing detailed service information
 */

import { X, Edit, TrendingUp, Users, CheckCircle, AlertTriangle, Clock, Star } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICE_STATUS,
  getInterestRateColor,
  getAdoptionPercentage,
  getApprovalRateColor,
} from '../../data/servicesData';

const ServiceDetailsDrawer = ({ service, isOpen, onClose, onEdit }) => {
  if (!service) return null;

  const categoryConfig = SERVICE_CATEGORIES[service.category];
  const statusConfig = SERVICE_STATUS[service.status];
  const adoptionPercentage = getAdoptionPercentage(service.adoptionUsers, service.totalCapacity);
  const interestRateColor = getInterestRateColor(service.interestRate, service.category);
  const approvalRateColor = getApprovalRateColor(service.approvalRate);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full md:w-[600px] bg-white shadow-2xl z-50 transform transition-transform duration-300 overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-5 z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border ${categoryConfig.color}`}
                >
                  {categoryConfig.icon} {categoryConfig.label}
                </span>
                <span className="text-xs font-semibold text-slate-400">{service.id}</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{service.serviceName}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X size={20} className="text-slate-500" />
            </button>
          </div>

          {/* Status & Quick Edit */}
          <div className="flex items-center gap-3 mt-4">
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${statusConfig.bgColor} ${statusConfig.color} border-${statusConfig.color.replace('text-', '')}-200`}
            >
              <span className={`h-2 w-2 rounded-full ${statusConfig.dotColor} animate-pulse`} />
              <span className="text-sm font-bold">{statusConfig.label}</span>
            </div>
            <button
              onClick={() => onEdit(service)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
            >
              <Edit size={16} />
              Quick Edit
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Performance Metrics Grid */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
              Performance Metrics
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Interest Rate */}
              <div className="bg-white rounded-xl p-4 border border-slate-200">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <TrendingUp size={14} />
                  <span className="font-medium">
                    {service.category === 'SAVINGS' ? 'Yield Rate' : 'Interest Rate'}
                  </span>
                </div>
                <div className={`text-3xl font-bold ${interestRateColor}`}>
                  {service.interestRate}%
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {service.category === 'SAVINGS' ? 'Per annum' : 'Reducing balance'}
                </div>
              </div>

              {/* Approval Rate */}
              <div className="bg-white rounded-xl p-4 border border-slate-200">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <CheckCircle size={14} />
                  <span className="font-medium">Approval Rate</span>
                </div>
                <div className={`text-3xl font-bold ${approvalRateColor}`}>
                  {service.approvalRate}%
                </div>
                <div className="text-xs text-slate-500 mt-1">Last 30 days</div>
              </div>

              {/* Monthly Applications */}
              <div className="bg-white rounded-xl p-4 border border-slate-200">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <Users size={14} />
                  <span className="font-medium">Monthly Applications</span>
                </div>
                <div className="text-3xl font-bold text-slate-900">
                  {service.performance.monthlyApplications.toLocaleString()}
                </div>
                <div className="text-xs text-slate-500 mt-1">Current month</div>
              </div>

              {/* Customer Satisfaction */}
              <div className="bg-white rounded-xl p-4 border border-slate-200">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <Star size={14} />
                  <span className="font-medium">Satisfaction</span>
                </div>
                <div className="text-3xl font-bold text-amber-600">
                  {service.performance.customerSatisfaction}
                </div>
                <div className="flex gap-0.5 mt-2">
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
          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
              Adoption & Capacity
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 font-medium">Current Users</span>
                <span className="font-bold text-slate-900">
                  {service.adoptionUsers.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 font-medium">Total Capacity</span>
                <span className="font-bold text-slate-900">
                  {service.totalCapacity.toLocaleString()}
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
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 font-medium">Utilization</span>
                <span
                  className={`font-bold ${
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
            </div>
          </div>

          {/* Complaints & Issues */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                Complaints & Issues
              </h3>
              {service.complaintsCount > 0 && (
                <span className="px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-lg border border-red-200">
                  {service.complaintsCount} Active
                </span>
              )}
            </div>
            {service.complaintsCount === 0 ? (
              <div className="text-center py-6">
                <CheckCircle size={32} className="mx-auto text-green-500 mb-2" />
                <p className="text-sm font-medium text-slate-600">No active complaints</p>
                <p className="text-xs text-slate-400 mt-1">Service performing well</p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2 p-3 bg-red-50 rounded-lg border border-red-100">
                  <AlertTriangle size={16} className="text-red-600" />
                  <span className="text-sm text-red-700 font-medium">
                    {service.complaintsCount} complaint{service.complaintsCount > 1 ? 's' : ''}{' '}
                    require attention
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Tenure & Retention */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
              Tenure & Timeline
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                  <Clock size={16} />
                  Tenure
                </div>
                <span className="text-sm font-bold text-slate-900">{service.tenure}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 font-medium">Disbursement Time</span>
                <span className="text-sm font-bold text-slate-900">
                  {service.performance.disbursementTime}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 font-medium">Default Rate</span>
                <span
                  className={`text-sm font-bold ${
                    service.performance.defaultRate <= 2
                      ? 'text-green-600'
                      : service.performance.defaultRate <= 4
                      ? 'text-amber-600'
                      : 'text-red-600'
                  }`}
                >
                  {service.performance.defaultRate}%
                </span>
              </div>
            </div>
          </div>

          {/* Features */}
          {service.features && service.features.length > 0 && (
            <div className="bg-white rounded-2xl p-5 border border-slate-200">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
                Key Features
              </h3>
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
          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
              Eligibility Criteria
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">Age Range</p>
                <p className="text-sm font-bold text-slate-900">
                  {service.eligibility.minAge} - {service.eligibility.maxAge} years
                </p>
              </div>
              {service.eligibility.minIncome > 0 && (
                <div>
                  <p className="text-xs text-slate-500 mb-1">Min. Income</p>
                  <p className="text-sm font-bold text-slate-900">
                    ₹{service.eligibility.minIncome.toLocaleString()}/month
                  </p>
                </div>
              )}
              {service.eligibility.minCreditScore > 0 && (
                <div>
                  <p className="text-xs text-slate-500 mb-1">Min. Credit Score</p>
                  <p className="text-sm font-bold text-slate-900">
                    {service.eligibility.minCreditScore}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Metadata */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
              Service Information
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Created</span>
                <span className="font-semibold text-slate-700">
                  {new Date(service.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Last Updated</span>
                <span className="font-semibold text-slate-700">
                  {new Date(service.lastUpdated).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceDetailsDrawer;
