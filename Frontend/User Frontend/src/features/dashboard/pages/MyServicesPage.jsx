/**
 * My Services Page
 * Display all active and applied services by the user
 */

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { useLocation, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  ChevronRight, Download, Eye, CreditCard, 
  Clock, IndianRupee, TrendingUp, AlertCircle, CheckCircle, 
  XCircle, RefreshCw, Calendar, History, Star,
  Lock, ArrowRight, Wallet, PiggyBank
} from 'lucide-react';
import { MOCK_USER_ACTIVE_SERVICES, MOCK_APPLICATIONS_HISTORY } from '../../../constants/mockData';

const MyServicesPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedTab, setSelectedTab] = useState('active');
  const [expandedService, setExpandedService] = useState(null);
  const [expandedHistory, setExpandedHistory] = useState(null);
  const [historyReasonOpen, setHistoryReasonOpen] = useState(null);
  const [progressModal, setProgressModal] = useState({ open: false, app: null });
  const [reviews, setReviews] = useState({});

  if (!user) return null;

  useEffect(() => {
    const serviceId = location.state?.serviceId;
    if (serviceId) {
      setSelectedTab('active');
      setExpandedService(serviceId);
    }
  }, [location.state]);

  // Handler functions for all clickable actions
  const handleViewDetails = (serviceId) => {
    console.log('Viewing details for service:', serviceId);
    // Navigation logic: navigate(`/services/${serviceId}`);
    alert(`Opening detailed view for service ${serviceId}`);
  };

  const handleDownloadDocument = (serviceId, docType) => {
    console.log('Downloading document:', docType, 'for service:', serviceId);
    // API call: downloadDocument(serviceId, docType);
    alert(`Downloading ${docType} for service ${serviceId}`);
  };

  const handleTrackStatus = (app) => {
    setProgressModal({ open: true, app });
  };

  const handleRatingSelect = (serviceId, rating) => {
    setReviews((prev) => ({
      ...prev,
      [serviceId]: {
        ...prev[serviceId],
        rating,
      },
    }));
  };

  const handleReviewChange = (serviceId, comment) => {
    setReviews((prev) => ({
      ...prev,
      [serviceId]: {
        ...prev[serviceId],
        comment,
      },
    }));
  };

  const handleReviewSubmit = (serviceId) => {
    const review = reviews[serviceId];
    if (!review?.rating || !review?.comment?.trim()) {
      alert('Please provide a rating and a short review.');
      return;
    }
    setReviews((prev) => ({
      ...prev,
      [serviceId]: {
        ...prev[serviceId],
        submitted: true,
      },
    }));
  };

  const getProgressSteps = (app) => {
    const steps = [
      { key: 'submitted', label: 'Submitted', detail: `Applied on ${app.appliedAt}` },
      { key: 'verification', label: 'Verification', detail: 'Documents under review' },
      { key: 'review', label: 'Under Review', detail: 'Eligibility assessment in progress' },
      {
        key: 'decision',
        label: app.status === 'REJECTED' ? 'Rejected' : app.status === 'APPROVED' ? 'Approved' : 'Decision',
        detail: app.status === 'REJECTED' ? app.reason : app.status === 'APPROVED' ? 'Application approved by bank' : 'Awaiting final decision',
      },
    ];

    let currentIndex = 0;
    if (app.status === 'PENDING') currentIndex = 2;
    if (app.status === 'APPROVED' || app.status === 'REJECTED') currentIndex = 3;

    return { steps, currentIndex };
  };

  const getHistorySteps = (app, showReason) => {
    const steps = [
      { key: 'submitted', label: 'Submitted', detail: `Applied on ${app.appliedAt}` },
      { key: 'review', label: 'Under Review', detail: 'Bank review in progress' },
      {
        key: 'decision',
        label: app.status === 'REJECTED' ? 'Rejected' : app.status === 'APPROVED' ? 'Approved' : 'Decision',
        detail:
          app.status === 'APPROVED'
            ? 'Application approved by bank'
            : app.status === 'REJECTED'
            ? showReason
              ? app.reason
              : 'Decision recorded'
            : 'Awaiting final decision',
      },
    ];

    let currentIndex = 0;
    if (app.status === 'PENDING') currentIndex = 1;
    if (app.status === 'APPROVED' || app.status === 'REJECTED') currentIndex = 2;

    return { steps, currentIndex };
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'APPROVED':
        return { 
          bg: 'bg-emerald-50', 
          text: 'text-emerald-700', 
          border: 'border-emerald-200',
          icon: <CheckCircle size={16} className="text-emerald-600" />
        };
      case 'PENDING':
        return { 
          bg: 'bg-amber-50', 
          text: 'text-amber-700', 
          border: 'border-amber-200',
          icon: <Clock size={16} className="text-amber-600" />
        };
      case 'REJECTED':
        return { 
          bg: 'bg-red-50', 
          text: 'text-red-700', 
          border: 'border-red-200',
          icon: <XCircle size={16} className="text-red-600" />
        };
      default:
        return { 
          bg: 'bg-slate-50', 
          text: 'text-slate-700', 
          border: 'border-slate-200',
          icon: <AlertCircle size={16} className="text-slate-600" />
        };
    }
  };

  const getServiceIcon = (serviceType) => {
    if (serviceType.toLowerCase().includes('credit card')) return <CreditCard size={24} className="text-indigo-600" />;
    if (serviceType.toLowerCase().includes('loan')) return <Wallet size={24} className="text-indigo-600" />;
    if (serviceType.toLowerCase().includes('investment')) return <TrendingUp size={24} className="text-indigo-600" />;
    if (serviceType.toLowerCase().includes('insurance')) return <Lock size={24} className="text-indigo-600" />;
    return <PiggyBank size={24} className="text-indigo-600" />;
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header with Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">My Services</h1>
            <p className="text-slate-600">Manage all your active and applied financial services</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => navigate('/marketplace')}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-lg hover:shadow-xl font-semibold"
            >
              <TrendingUp size={18} />
              Explore Services
            </button>
            <button 
              onClick={() => alert('Refreshing services data...')}
              className="p-3 border-2 border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <RefreshCw size={18} />
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <CreditCard size={28} />
              <span className="text-2xl font-bold">{MOCK_USER_ACTIVE_SERVICES.length}</span>
            </div>
            <p className="text-indigo-100 text-sm font-medium">Active Services</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <IndianRupee size={28} />
              <span className="text-2xl font-bold">₹45.2K</span>
            </div>
            <p className="text-emerald-100 text-sm font-medium">Total Monthly EMI</p>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <Clock size={28} />
              <span className="text-2xl font-bold">₹18.5K</span>
            </div>
            <p className="text-amber-100 text-sm font-medium">Upcoming Payment</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <TrendingUp size={28} />
              <span className="text-2xl font-bold">₹8.5L</span>
            </div>
            <p className="text-purple-100 text-sm font-medium">Total Credit Limit</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b-2 border-slate-200">
          <button
            onClick={() => setSelectedTab('active')}
            className={`px-8 py-4 font-bold border-b-4 transition-all ${
              selectedTab === 'active'
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            } rounded-t-xl`}
          >
            Active Services ({MOCK_USER_ACTIVE_SERVICES.length})
          </button>
          <button
            onClick={() => setSelectedTab('history')}
            className={`px-8 py-4 font-bold border-b-4 transition-all ${
              selectedTab === 'history'
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            } rounded-t-xl`}
          >
            Application History ({MOCK_APPLICATIONS_HISTORY.length})
          </button>
        </div>

        {/* Active Services */}
        {selectedTab === 'active' && (
          <div className="space-y-6">
            {MOCK_USER_ACTIVE_SERVICES.length > 0 ? (
              MOCK_USER_ACTIVE_SERVICES.map((service) => (
                <div 
                  key={service.id} 
                  className="bg-white rounded-3xl border-2 border-slate-200 overflow-hidden hover:shadow-2xl hover:border-indigo-200 transition-all duration-300"
                >
                  {/* Service Header */}
                  <div 
                    className="p-8 flex items-start justify-between cursor-pointer hover:bg-gradient-to-r hover:from-slate-50 hover:to-transparent transition-all" 
                    onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                  >
                    <div className="flex gap-5 flex-1">
                      {/* Service Icon */}
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center flex-shrink-0 border-2 border-indigo-200">
                        {getServiceIcon(service.serviceName)}
                      </div>
                      
                      {/* Service Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-2xl font-bold text-slate-900">{service.serviceName}</h3>
                          <span
                            className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full border-2 ${getStatusColor(service.status).bg} ${
                              getStatusColor(service.status).text
                            } ${getStatusColor(service.status).border}`}
                          >
                            {getStatusColor(service.status).icon}
                            {service.status}
                          </span>
                        </div>
                        <p className="text-slate-600 font-medium text-lg mb-3">{service.bankName}</p>
                        
                        {/* Key Metrics Row */}
                        <div className="flex flex-wrap gap-6 mt-4">
                          <div className="flex items-center gap-2">
                            <IndianRupee size={18} className="text-indigo-600" />
                            <div>
                              <p className="text-xs text-slate-500 font-medium">
                                {service.loanAmount ? 'Loan Amount' : 'Credit Limit'}
                              </p>
                              <p className="text-lg font-bold text-slate-900">
                                ₹{(service.loanAmount || service.creditLimit)?.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar size={18} className="text-emerald-600" />
                            <div>
                              <p className="text-xs text-slate-500 font-medium">Monthly EMI</p>
                              <p className="text-lg font-bold text-emerald-600">
                                ₹{service.monthlyEMI?.toLocaleString() || 'N/A'}
                              </p>
                            </div>
                          </div>
                          {service.remainingTenure && (
                            <div className="flex items-center gap-2">
                              <Clock size={18} className="text-amber-600" />
                              <div>
                                <p className="text-xs text-slate-500 font-medium">Remaining Tenure</p>
                                <p className="text-lg font-bold text-slate-900">{service.remainingTenure} months</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Expand Button */}
                    <button className="p-3 hover:bg-slate-100 rounded-xl transition-colors">
                      <ChevronRight 
                        size={24} 
                        className={`text-slate-500 transition-transform ${expandedService === service.id ? 'rotate-90' : ''}`} 
                      />
                    </button>
                  </div>

                  {/* Service Details - Collapsible */}
                  {expandedService === service.id && (
                    <div className="border-t-2 border-slate-100 bg-gradient-to-br from-slate-50 to-white">
                      <div className="px-8 py-6 space-y-6">
                        <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-slate-600">
                          <span>Applied: <strong className="text-slate-900">{service.appliedAt}</strong></span>
                          <span>Approved: <strong className="text-slate-900">{service.approvedAt || 'Pending'}</strong></span>
                          {service.remainingTenure && (
                            <span>Tenure Left: <strong className="text-slate-900">{service.remainingTenure} months</strong></span>
                          )}
                        </div>

                        <div className="bg-white border-2 border-slate-200 rounded-2xl p-5">
                          <div className="flex items-center justify-between gap-4 mb-4">
                            <p className="text-sm font-bold text-slate-900">Review This Service</p>
                            {reviews[service.id]?.submitted && (
                              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                                Submitted
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-4">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => handleRatingSelect(service.id, star)}
                                className="p-1"
                                aria-label={`Rate ${star} stars`}
                              >
                                <Star
                                  size={20}
                                  className={reviews[service.id]?.rating >= star ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}
                                />
                              </button>
                            ))}
                          </div>
                          <textarea
                            rows="3"
                            placeholder="Share your experience with this service"
                            value={reviews[service.id]?.comment || ''}
                            onChange={(event) => handleReviewChange(service.id, event.target.value)}
                            className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50 text-sm font-medium text-slate-700 resize-none"
                          />
                          <div className="flex justify-end mt-4">
                            <button
                              type="button"
                              onClick={() => handleReviewSubmit(service.id)}
                              className="px-5 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors"
                            >
                              Submit Review
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-gradient-to-br from-slate-50 to-white rounded-3xl border-2 border-slate-200 shadow-sm">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-full flex items-center justify-center">
                  <CreditCard size={48} className="text-indigo-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">No Active Services</h3>
                <p className="text-slate-600 mb-8 text-lg">Browse marketplace and apply for financial services to get started</p>
                <button 
                  onClick={() => navigate('/marketplace')}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-lg hover:shadow-xl font-bold"
                >
                  <TrendingUp size={20} />
                  Explore Services
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Application History */}
        {selectedTab === 'history' && (
          <div className="space-y-5">
            {MOCK_APPLICATIONS_HISTORY.length > 0 ? (
              MOCK_APPLICATIONS_HISTORY.map((app) => (
                <div
                  key={app.id}
                  className="bg-white rounded-3xl border-2 border-slate-200 overflow-hidden hover:shadow-2xl hover:border-indigo-200 transition-all duration-300"
                >
                  <div
                    className="p-8 flex items-start justify-between cursor-pointer hover:bg-gradient-to-r hover:from-slate-50 hover:to-transparent transition-all"
                    onClick={() => {
                      setExpandedHistory(expandedHistory === app.id ? null : app.id);
                      setHistoryReasonOpen(null);
                    }}
                  >
                    <div className="flex gap-5 flex-1">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center flex-shrink-0 border-2 border-indigo-200">
                        {getServiceIcon(app.serviceName)}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-2xl font-bold text-slate-900">{app.serviceName}</h3>
                          <span
                            className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full border-2 ${getStatusColor(app.status).bg} ${
                              getStatusColor(app.status).text
                            } ${getStatusColor(app.status).border}`}
                          >
                            {getStatusColor(app.status).icon}
                            {app.status}
                          </span>
                        </div>
                        <p className="text-slate-600 font-medium text-lg">{app.bankName}</p>
                      </div>
                    </div>

                    <button className="p-3 hover:bg-slate-100 rounded-xl transition-colors">
                      <ChevronRight
                        size={24}
                        className={`text-slate-500 transition-transform ${expandedHistory === app.id ? 'rotate-90' : ''}`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {expandedHistory === app.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t-2 border-slate-100 bg-gradient-to-br from-slate-50 to-white">
                          <div className="px-8 py-6 space-y-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Application ID</p>
                                <p className="mt-1 text-sm font-semibold text-slate-900 font-mono">#{app.id.slice(-8).toUpperCase()}</p>
                              </div>
                              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Applied Date</p>
                                <p className="mt-1 text-sm font-semibold text-slate-900">{app.appliedAt}</p>
                              </div>
                            </div>

                            {app.status === 'PENDING' && (
                              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
                                Under bank review. We will notify you once a decision is available.
                              </div>
                            )}

                            <div className="space-y-4">
                              <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Status Timeline</p>
                              {(() => {
                                const { steps, currentIndex } = getHistorySteps(app, historyReasonOpen === app.id);
                                return steps.map((step, index) => {
                                  const isComplete = index < currentIndex;
                                  const isCurrent = index === currentIndex;
                                  const isRejected = app.status === 'REJECTED' && step.key === 'decision';
                                  const iconColor = isRejected
                                    ? 'text-red-600'
                                    : isComplete
                                    ? 'text-emerald-600'
                                    : isCurrent
                                    ? 'text-amber-600'
                                    : 'text-slate-300';

                                  return (
                                    <div key={step.key} className="flex items-start gap-4">
                                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                        isComplete
                                          ? 'bg-emerald-100'
                                          : isRejected
                                          ? 'bg-red-100'
                                          : isCurrent
                                          ? 'bg-amber-100'
                                          : 'bg-slate-100'
                                      }`}>
                                        {isRejected ? (
                                          <XCircle size={20} className={iconColor} />
                                        ) : isComplete ? (
                                          <CheckCircle size={20} className={iconColor} />
                                        ) : (
                                          <Clock size={20} className={iconColor} />
                                        )}
                                      </div>
                                      <div className="flex-1">
                                        <p className={`font-semibold ${isCurrent ? 'text-slate-900' : 'text-slate-700'}`}>
                                          {step.label}
                                        </p>
                                        <p className="text-sm text-slate-500 mt-1">{step.detail}</p>
                                      </div>
                                    </div>
                                  );
                                });
                              })()}
                            </div>

                            {app.status === 'REJECTED' && (
                              <div className="space-y-3">
                                <button
                                  type="button"
                                  onClick={() => setHistoryReasonOpen(historyReasonOpen === app.id ? null : app.id)}
                                  className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
                                >
                                  <AlertCircle size={16} />
                                  {historyReasonOpen === app.id ? 'Hide Reason' : 'View Reason'}
                                </button>
                                <AnimatePresence>
                                  {historyReasonOpen === app.id && (
                                    <motion.div
                                      initial={{ opacity: 0, y: -6 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, y: -6 }}
                                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                                      className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                                    >
                                      {app.reason}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            )}

                            <div className="flex flex-col sm:flex-row gap-3">
                              {app.status === 'PENDING' && (
                                <button
                                  onClick={() => handleTrackStatus(app)}
                                  className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all font-bold shadow-md hover:shadow-lg"
                                >
                                  <Eye size={18} />
                                  Track Status
                                </button>
                              )}
                              {app.status === 'APPROVED' && (
                                <button
                                  onClick={() => handleViewDetails(app.id)}
                                  className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl hover:from-emerald-700 hover:to-emerald-800 transition-all font-bold shadow-md hover:shadow-lg"
                                >
                                  <CheckCircle size={18} />
                                  View Service
                                </button>
                              )}
                              <button
                                onClick={() => handleDownloadDocument(app.id, 'application')}
                                className="flex items-center justify-center gap-2 px-5 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-all font-bold"
                              >
                                <Download size={18} />
                                Download
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-gradient-to-br from-slate-50 to-white rounded-3xl border-2 border-slate-200 shadow-sm">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center">
                  <History size={48} className="text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">No Application History</h3>
                <p className="text-slate-600 mb-8 text-lg">Your service applications will appear here</p>
                <button 
                  onClick={() => navigate('/marketplace')}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-lg hover:shadow-xl font-bold"
                >
                  <TrendingUp size={20} />
                  Browse Marketplace
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {progressModal.open && progressModal.app && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full border-2 border-slate-200 overflow-hidden">
            <div className="p-6 border-b-2 border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Application Progress</p>
                <h3 className="text-2xl font-bold text-slate-900">
                  {progressModal.app.serviceName} • {progressModal.app.bankName}
                </h3>
              </div>
              <button
                onClick={() => setProgressModal({ open: false, app: null })}
                className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <XCircle size={24} className="text-slate-500" />
              </button>
            </div>
            <div className="p-6">
              {(() => {
                const { steps, currentIndex } = getProgressSteps(progressModal.app);
                return (
                  <div className="space-y-5">
                    {steps.map((step, index) => {
                      const isComplete = index < currentIndex;
                      const isCurrent = index === currentIndex;
                      const isRejected = progressModal.app.status === 'REJECTED' && isCurrent;
                      const iconColor = isRejected
                        ? 'text-red-600'
                        : isComplete
                        ? 'text-emerald-600'
                        : isCurrent
                        ? 'text-amber-600'
                        : 'text-slate-300';

                      return (
                        <div key={step.key} className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            isComplete
                              ? 'bg-emerald-100'
                              : isRejected
                              ? 'bg-red-100'
                              : isCurrent
                              ? 'bg-amber-100'
                              : 'bg-slate-100'
                          }`}>
                            {isRejected ? (
                              <XCircle size={20} className={iconColor} />
                            ) : isComplete ? (
                              <CheckCircle size={20} className={iconColor} />
                            ) : (
                              <Clock size={20} className={iconColor} />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className={`font-bold ${isCurrent ? 'text-slate-900' : 'text-slate-700'}`}>
                              {step.label}
                            </p>
                            <p className="text-sm text-slate-500 mt-1">{step.detail}</p>
                          </div>
                        </div>
                      );
                    })}
                    <div className="mt-6 bg-slate-50 border border-slate-200 rounded-2xl p-4">
                      <p className="text-xs text-slate-600 font-semibold">
                        Current Status: <span className="text-slate-900">{progressModal.app.status}</span>
                      </p>
                      <p className="text-xs text-slate-500 mt-2">
                        We will notify you by email once the status changes.
                      </p>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default MyServicesPage;
