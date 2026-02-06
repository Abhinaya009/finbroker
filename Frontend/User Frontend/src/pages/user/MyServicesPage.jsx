/**
 * My Services Page
 * Display all active and applied services by the user
 */

import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { 
  ChevronRight, Download, Eye, MoreVertical, CreditCard, FileText, 
  Clock, IndianRupee, TrendingUp, AlertCircle, CheckCircle, 
  XCircle, Filter, Search, RefreshCw, Bell, Calendar, History,
  Settings, Lock, ArrowRight, Wallet, PiggyBank
} from 'lucide-react';
import { MOCK_USER_ACTIVE_SERVICES, MOCK_APPLICATIONS_HISTORY } from '../../constants/mockData';

const MyServicesPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState('active');
  const [expandedService, setExpandedService] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  if (!user) return null;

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

  const handleMakePayment = (serviceId) => {
    console.log('Make payment for service:', serviceId);
    // Navigation logic: navigate(`/payment/${serviceId}`);
    alert(`Redirecting to payment page for service ${serviceId}`);
  };

  const handleViewTransactions = (serviceId) => {
    console.log('View transactions for service:', serviceId);
    // Navigation logic: navigate(`/transactions/${serviceId}`);
    alert(`Opening transaction history for service ${serviceId}`);
  };

  const handleRaiseDispute = (serviceId) => {
    console.log('Raise dispute for service:', serviceId);
    // Navigation logic: navigate(`/dispute/${serviceId}`);
    alert(`Opening dispute form for service ${serviceId}`);
  };

  const handleManageAutoDebit = (serviceId) => {
    console.log('Manage auto-debit for service:', serviceId);
    // API call: manageAutoDebit(serviceId);
    alert(`Managing auto-debit settings for service ${serviceId}`);
  };

  const handleContactSupport = (serviceId) => {
    console.log('Contact support for service:', serviceId);
    // Navigation logic: navigate(`/support?service=${serviceId}`);
    alert(`Opening support chat for service ${serviceId}`);
  };

  const handleCloseAccount = (serviceId) => {
    const confirm = window.confirm('Are you sure you want to initiate account closure?');
    if (confirm) {
      console.log('Close account for service:', serviceId);
      alert(`Account closure request initiated for service ${serviceId}`);
    }
  };

  const handleApplyAgain = (appId) => {
    console.log('Reapply for application:', appId);
    alert(`Redirecting to reapplication for ${appId}`);
  };

  const handleViewRejectionReason = (appId) => {
    console.log('View rejection reason for:', appId);
    alert(`Showing detailed rejection reason for ${appId}`);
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

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search services by name, bank, or type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-6 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors font-medium"
            >
              <option value="recent">Most Recent</option>
              <option value="oldest">Oldest First</option>
              <option value="amount-high">Amount: High to Low</option>
              <option value="amount-low">Amount: Low to High</option>
              <option value="emi-high">EMI: High to Low</option>
              <option value="emi-low">EMI: Low to High</option>
            </select>
            <button className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors font-semibold">
              <Filter size={18} />
              Filter
            </button>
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
                      {/* Detailed Statistics */}
                      <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                        <div className="bg-white rounded-2xl p-5 border-2 border-slate-200 shadow-sm">
                          <p className="text-sm text-slate-600 font-semibold mb-2 flex items-center gap-2">
                            <Calendar size={16} className="text-indigo-600" />
                            Application Date
                          </p>
                          <p className="text-xl font-bold text-slate-900">{service.appliedAt}</p>
                        </div>
                        <div className="bg-white rounded-2xl p-5 border-2 border-slate-200 shadow-sm">
                          <p className="text-sm text-slate-600 font-semibold mb-2 flex items-center gap-2">
                            <CheckCircle size={16} className="text-emerald-600" />
                            Approval Date
                          </p>
                          <p className="text-xl font-bold text-slate-900">{service.approvedAt || 'Pending'}</p>
                        </div>
                        <div className="bg-white rounded-2xl p-5 border-2 border-indigo-200 shadow-sm bg-gradient-to-br from-indigo-50 to-white">
                          <p className="text-sm text-slate-600 font-semibold mb-2 flex items-center gap-2">
                            <IndianRupee size={16} className="text-indigo-600" />
                            Interest Rate
                          </p>
                          <p className="text-xl font-bold text-indigo-600">12.5% p.a.</p>
                        </div>
                        <div className="bg-white rounded-2xl p-5 border-2 border-amber-200 shadow-sm bg-gradient-to-br from-amber-50 to-white">
                          <p className="text-sm text-slate-600 font-semibold mb-2 flex items-center gap-2">
                            <Clock size={16} className="text-amber-600" />
                            Next Payment Due
                          </p>
                          <p className="text-xl font-bold text-amber-600">15 Feb 2026</p>
                        </div>
                      </div>

                      {/* Account Number */}
                      <div className="px-8 mb-6">
                        <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-2xl p-6 text-white">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-slate-300 text-sm font-medium mb-2">Account Number</p>
                              <p className="text-3xl font-mono font-bold tracking-wider">
                                **** **** **** {service.id.slice(-4)}
                              </p>
                            </div>
                            <CreditCard size={48} className="text-slate-400" />
                          </div>
                        </div>
                      </div>

                      {/* Service Progress (if loan) */}
                      {service.remainingTenure && (
                        <div className="px-8 mb-6">
                          <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                              <p className="font-bold text-slate-900 text-lg flex items-center gap-2">
                                <TrendingUp size={20} className="text-indigo-600" />
                                Loan Repayment Progress
                              </p>
                              <p className="text-sm font-semibold text-slate-600 bg-slate-100 px-4 py-2 rounded-lg">
                                {service.remainingTenure} months remaining
                              </p>
                            </div>
                            <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-700 rounded-full" style={{ width: '50%' }} />
                            </div>
                            <div className="flex justify-between mt-3">
                              <span className="text-sm font-semibold text-indigo-600">50% Completed</span>
                              <span className="text-sm font-semibold text-slate-600">₹{(service.loanAmount / 2).toLocaleString()} Paid</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Credit Card Info */}
                      {service.usedAmount && (
                        <div className="px-8 mb-6">
                          <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                              <p className="font-bold text-slate-900 text-lg flex items-center gap-2">
                                <CreditCard size={20} className="text-amber-600" />
                                Credit Utilization
                              </p>
                              <p className="text-sm font-semibold text-slate-600 bg-slate-100 px-4 py-2 rounded-lg">
                                ₹{service.usedAmount?.toLocaleString()} / ₹{service.creditLimit?.toLocaleString()}
                              </p>
                            </div>
                            <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 rounded-full"
                                style={{
                                  width: `${(service.usedAmount / service.creditLimit) * 100}%`,
                                }}
                              />
                            </div>
                            <div className="flex justify-between mt-3">
                              <span className="text-sm font-semibold text-amber-600">
                                {Math.round((service.usedAmount / service.creditLimit) * 100)}% Used
                              </span>
                              <span className="text-sm font-semibold text-emerald-600">
                                Available: ₹{(service.creditLimit - service.usedAmount).toLocaleString()}
                              </span>
                            </div>
                            {service.dueAmount > 0 && (
                              <div className="mt-4 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                                <p className="text-sm font-bold text-red-700 flex items-center gap-2">
                                  <AlertCircle size={18} />
                                  Outstanding Amount: ₹{service.dueAmount?.toLocaleString()}
                                  <span className="ml-auto text-xs font-semibold bg-red-100 px-3 py-1 rounded-full">Due: 15 Feb 2026</span>
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="px-8 pb-8">
                        <div className="bg-white rounded-2xl p-6 border-2 border-slate-200">
                          <p className="font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
                            <Settings size={20} className="text-indigo-600" />
                            Quick Actions
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            <button 
                              onClick={() => handleMakePayment(service.id)}
                              className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 border-2 border-emerald-300 text-emerald-700 rounded-xl hover:from-emerald-600 hover:to-emerald-700 hover:text-white transition-all font-bold shadow-sm hover:shadow-lg group"
                            >
                              <IndianRupee size={24} className="group-hover:scale-110 transition-transform" />
                              <span className="text-sm">Make Payment</span>
                            </button>
                            <button 
                              onClick={() => handleViewDetails(service.id)}
                              className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 border-2 border-indigo-300 text-indigo-700 rounded-xl hover:from-indigo-600 hover:to-indigo-700 hover:text-white transition-all font-bold shadow-sm hover:shadow-lg group"
                            >
                              <Eye size={24} className="group-hover:scale-110 transition-transform" />
                              <span className="text-sm">View Details</span>
                            </button>
                            <button 
                              onClick={() => handleDownloadDocument(service.id, 'statement')}
                              className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 text-blue-700 rounded-xl hover:from-blue-600 hover:to-blue-700 hover:text-white transition-all font-bold shadow-sm hover:shadow-lg group"
                            >
                              <Download size={24} className="group-hover:scale-110 transition-transform" />
                              <span className="text-sm">Download</span>
                            </button>
                            <button 
                              onClick={() => handleViewTransactions(service.id)}
                              className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 text-purple-700 rounded-xl hover:from-purple-600 hover:to-purple-700 hover:text-white transition-all font-bold shadow-sm hover:shadow-lg group"
                            >
                              <History size={24} className="group-hover:scale-110 transition-transform" />
                              <span className="text-sm">Transactions</span>
                            </button>
                            <button 
                              onClick={() => handleManageAutoDebit(service.id)}
                              className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-cyan-50 to-cyan-100 border-2 border-cyan-300 text-cyan-700 rounded-xl hover:from-cyan-600 hover:to-cyan-700 hover:text-white transition-all font-bold shadow-sm hover:shadow-lg group"
                            >
                              <RefreshCw size={24} className="group-hover:scale-110 transition-transform" />
                              <span className="text-sm">Auto-Debit</span>
                            </button>
                            <button 
                              onClick={() => handleDownloadDocument(service.id, 'agreement')}
                              className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-300 text-orange-700 rounded-xl hover:from-orange-600 hover:to-orange-700 hover:text-white transition-all font-bold shadow-sm hover:shadow-lg group"
                            >
                              <FileText size={24} className="group-hover:scale-110 transition-transform" />
                              <span className="text-sm">Agreement</span>
                            </button>
                            <button 
                              onClick={() => handleRaiseDispute(service.id)}
                              className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-300 text-amber-700 rounded-xl hover:from-amber-600 hover:to-amber-700 hover:text-white transition-all font-bold shadow-sm hover:shadow-lg group"
                            >
                              <AlertCircle size={24} className="group-hover:scale-110 transition-transform" />
                              <span className="text-sm">Raise Issue</span>
                            </button>
                            <button 
                              onClick={() => handleContactSupport(service.id)}
                              className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-pink-50 to-pink-100 border-2 border-pink-300 text-pink-700 rounded-xl hover:from-pink-600 hover:to-pink-700 hover:text-white transition-all font-bold shadow-sm hover:shadow-lg group"
                            >
                              <Bell size={24} className="group-hover:scale-110 transition-transform" />
                              <span className="text-sm">Support</span>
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
                  className="bg-white rounded-3xl border-2 border-slate-200 p-8 hover:shadow-xl hover:border-indigo-200 transition-all duration-300"
                >
                  <div className="flex items-start justify-between flex-wrap gap-6">
                    <div className="flex gap-5 flex-1 min-w-[300px]">
                      {/* Application Icon */}
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center flex-shrink-0 border-2 border-slate-300">
                        {getServiceIcon(app.serviceName)}
                      </div>
                      
                      {/* Application Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-slate-900">{app.serviceName}</h3>
                          <span
                            className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full border-2 ${getStatusColor(app.status).bg} ${
                              getStatusColor(app.status).text
                            } ${getStatusColor(app.status).border}`}
                          >
                            {getStatusColor(app.status).icon}
                            {app.status}
                          </span>
                        </div>
                        <p className="text-slate-600 font-medium text-lg mb-4">{app.bankName}</p>
                        
                        {/* Application Details Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                            <p className="text-xs text-slate-500 font-bold mb-1 uppercase tracking-wide">Applied On</p>
                            <p className="font-bold text-slate-900 text-sm">{app.appliedAt}</p>
                          </div>
                          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                            <p className="text-xs text-slate-500 font-bold mb-1 uppercase tracking-wide">Application ID</p>
                            <p className="font-bold text-slate-900 text-sm font-mono">#{app.id.slice(-8).toUpperCase()}</p>
                          </div>
                          <div className={`rounded-xl p-4 border-2 ${
                            app.status === 'APPROVED' ? 'bg-emerald-50 border-emerald-200' : 
                            app.status === 'PENDING' ? 'bg-amber-50 border-amber-200' : 
                            'bg-red-50 border-red-200'
                          }`}>
                            <p className="text-xs text-slate-500 font-bold mb-1 uppercase tracking-wide">Status Reason</p>
                            <p className={`font-bold text-sm ${
                              app.status === 'APPROVED' ? 'text-emerald-700' : 
                              app.status === 'PENDING' ? 'text-amber-700' : 
                              'text-red-700'
                            }`}>
                              {app.reason}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3 min-w-[200px]">
                      {app.status === 'PENDING' && (
                        <button 
                          onClick={() => handleViewDetails(app.id)}
                          className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all font-bold shadow-md hover:shadow-lg"
                        >
                          <Eye size={18} />
                          Track Status
                        </button>
                      )}
                      {app.status === 'APPROVED' && (
                        <button 
                          onClick={() => handleViewDetails(app.id)}
                          className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl hover:from-emerald-700 hover:to-emerald-800 transition-all font-bold shadow-md hover:shadow-lg"
                        >
                          <CheckCircle size={18} />
                          View Service
                        </button>
                      )}
                      {app.status === 'REJECTED' && (
                        <>
                          <button 
                            onClick={() => handleViewRejectionReason(app.id)}
                            className="flex items-center justify-center gap-2 px-6 py-3 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-all font-bold border-2 border-red-300"
                          >
                            <AlertCircle size={18} />
                            View Reason
                          </button>
                          <button 
                            onClick={() => handleApplyAgain(app.id)}
                            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all font-bold shadow-md hover:shadow-lg"
                          >
                            <RefreshCw size={18} />
                            Reapply
                          </button>
                        </>
                      )}
                      <button 
                        onClick={() => handleDownloadDocument(app.id, 'application')}
                        className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-all font-bold"
                      >
                        <Download size={18} />
                        Download
                      </button>
                    </div>
                  </div>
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
    </DashboardLayout>
  );
};

export default MyServicesPage;
