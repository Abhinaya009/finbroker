/**
 * ServiceCard - Reusable service card component with visual indicators
 */

import { TrendingUp, Users, Clock, AlertCircle, ToggleLeft, ToggleRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICE_STATUS,
  getInterestRateColor,
  getAdoptionPercentage,
  getApprovalRateColor,
} from '../../data/servicesData';

const ServiceCard = ({ service, onClick, onToggleStatus }) => {
  const categoryConfig = SERVICE_CATEGORIES[service.category];
  const statusConfig = SERVICE_STATUS[service.status];
  const adoptionPercentage = getAdoptionPercentage(service.adoptionUsers, service.totalCapacity);
  const interestRateColor = getInterestRateColor(service.interestRate, service.category);
  const approvalRateColor = getApprovalRateColor(service.approvalRate);

  const handleToggleStatus = (e) => {
    e.stopPropagation(); // Prevent card click
    // Only allow toggle if not inactive
    if (service.status !== 'INACTIVE') {
      onToggleStatus(service.id);
    }
  };

  const isInactive = service.status === 'INACTIVE';

  return (
    <div
      onClick={() => onClick(service)}
      className={`bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer group ${
        isInactive 
          ? 'border-slate-300 opacity-75 bg-slate-50/50' 
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Inactive Overlay Badge */}
      {isInactive && (
        <div className="mb-3 flex items-center gap-2 px-3 py-2 bg-red-50 border border-red-200 rounded-xl">
          <AlertCircle size={14} className="text-red-600" />
          <span className="text-xs font-bold text-red-700">Deactivated - No New Onboarding</span>
        </div>
      )}

      {/* Header with Status Toggle */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border ${categoryConfig.color}`}
            >
              {categoryConfig.icon} {categoryConfig.label}
            </span>
            <span className="text-xs font-semibold text-slate-400">{service.id}</span>
          </div>
          <h3 className={`text-lg font-bold group-hover:text-indigo-600 transition-colors ${
            isInactive ? 'text-slate-600' : 'text-slate-900'
          }`}>
            {service.serviceName}
          </h3>
        </div>

        {/* Status Toggle */}
        {!isInactive ? (
          <button
            onClick={handleToggleStatus}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
              service.status === 'LIVE'
                ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
            title={service.status === 'LIVE' ? 'Click to pause' : 'Click to activate'}
          >
            {service.status === 'LIVE' ? (
              <ToggleRight size={16} className="text-green-600" />
            ) : (
              <ToggleLeft size={16} className="text-slate-400" />
            )}
            {statusConfig.label}
          </button>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold border bg-slate-100 text-slate-600 border-slate-200">
            {statusConfig.label}
          </div>
        )}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Interest Rate */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
            <TrendingUp size={12} />
            <span className="font-medium">
              {service.category === 'SAVINGS' ? 'Yield' : 'Interest Rate'}
            </span>
          </div>
          <div className={`text-2xl font-bold ${interestRateColor}`}>
            {service.interestRate}%
            {service.category === 'SAVINGS' && <span className="text-sm"> p.a.</span>}
          </div>
        </div>

        {/* Tenure */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
            <Clock size={12} />
            <span className="font-medium">Tenure</span>
          </div>
          <div className="text-sm font-bold text-slate-700">{service.tenure}</div>
        </div>
      </div>

      {/* Adoption Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs mb-2">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Users size={12} />
            <span className="font-medium">Adoption</span>
          </div>
          <span className="font-bold text-slate-700">
            {service.adoptionUsers.toLocaleString()} / {service.totalCapacity.toLocaleString()}
          </span>
        </div>
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              adoptionPercentage >= 90
                ? 'bg-red-500'
                : adoptionPercentage >= 70
                ? 'bg-amber-500'
                : 'bg-indigo-500'
            }`}
            style={{ width: `${adoptionPercentage}%` }}
          />
        </div>
        <div className="text-right text-xs font-bold text-slate-500 mt-1">
          {adoptionPercentage}% capacity
        </div>
      </div>

      {/* Approval Rate - Circular Progress Indicator */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <div className="flex items-center gap-3">
          {/* Circular Progress */}
          <div className="relative w-12 h-12">
            <svg className="w-12 h-12 transform -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="20"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
                className="text-slate-100"
              />
              <circle
                cx="24"
                cy="24"
                r="20"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
                strokeDasharray={`${(service.approvalRate / 100) * 125.6} 125.6`}
                className={approvalRateColor.replace('text-', 'text-')}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-xs font-bold ${approvalRateColor}`}>
                {service.approvalRate}%
              </span>
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500 font-medium">Approval Rate</div>
            <div className={`text-sm font-bold ${approvalRateColor}`}>
              {service.approvalRate >= 80
                ? 'Excellent'
                : service.approvalRate >= 60
                ? 'Good'
                : 'Needs Attention'}
            </div>
          </div>
        </div>

        {/* Complaints Indicator */}
        {service.complaintsCount > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 border border-red-100 rounded-lg">
            <AlertCircle size={14} className="text-red-600" />
            <span className="text-xs font-bold text-red-700">
              {service.complaintsCount} complaint{service.complaintsCount > 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>

      {/* Hover Indicator */}
      <div className="mt-4 pt-4 border-t border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="text-center text-xs font-semibold text-indigo-600">
          Click to view details →
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
