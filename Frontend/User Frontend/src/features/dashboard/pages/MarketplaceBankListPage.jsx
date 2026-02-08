/**
 * Marketplace Bank List Page
 * Shows all banks offering a specific card type
 * Temporary dummy data - Will be replaced with API response from backend
 */

import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { MARKETPLACE_CATEGORIES, CARD_TYPES, BANK_OFFERS } from '../../../constants/marketplace';
import MarketplaceServiceDetailsModal from '../components/MarketplaceServiceDetailsModal';
import { 
  ChevronLeft, 
  ChevronRight, 
  IndianRupee, 
  Star, 
  CheckCircle2, 
  TrendingUp,
  AlertCircle,
  ExternalLink,
  Filter,
  X,
  User,
  Mail,
  Phone,
  Briefcase,
  MapPin,
  FileText,
  Send,
  Calendar,
} from 'lucide-react';

const MarketplaceBankListPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { categoryId, cardTypeId } = useParams();
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedBank, setSelectedBank] = useState(null);
  const [sortBy, setSortBy] = useState('rating');
  const [detailBank, setDetailBank] = useState(null);
  const applicationInitialValues = {
    fullName: '',
    email: '',
    phone: '',
    occupation: '',
    annualIncome: '',
    employmentType: 'Salaried',
    panCard: '',
    address: '',
    city: '',
    pincode: '',
    existingRelationship: 'No',
  };

  const applicationSchema = Yup.object({
    fullName: Yup.string().min(3, 'Full name must be at least 3 characters').required('Full name is required'),
    email: Yup.string().email('Enter a valid email').required('Email is required'),
    phone: Yup.string()
      .matches(/^(\+91|0)?[6-9]\d{9}$/, 'Enter a valid phone number')
      .required('Phone number is required'),
    annualIncome: Yup.number()
      .typeError('Annual income must be a number')
      .min(1, 'Annual income is required')
      .required('Annual income is required'),
    employmentType: Yup.string().required('Employment type is required'),
    panCard: Yup.string()
      .matches(/^[A-Z]{5}[0-9]{4}[A-Z]$/, 'Enter a valid PAN (e.g., ABCDE1234F)')
      .required('PAN card number is required'),
  });

  const applicationFormik = useFormik({
    initialValues: applicationInitialValues,
    validationSchema: applicationSchema,
    onSubmit: (values, { resetForm, setSubmitting }) => {
      const application = {
        applicationId: `APP-${Date.now()}`,
        userId: user?.id,
        bankName: selectedBank?.bankName,
        productName: selectedBank?.cardName,
        categoryId,
        cardTypeId,
        applicationData: values,
        submittedAt: new Date().toISOString(),
        status: 'PENDING',
      };

      console.log('Application submitted to bank:', application);
      alert(`Application submitted successfully to ${selectedBank?.bankName}! \n\nApplication ID: ${application.applicationId}\n\nYou will receive a confirmation email shortly. The bank will review your application within 2-3 business days.`);

      resetForm();
      setShowApplicationForm(false);
      setSelectedBank(null);
      setSubmitting(false);
    },
  });

  // Find category and card type
  const category = MARKETPLACE_CATEGORIES.find((cat) => cat.id === categoryId);
  const cardTypes = CARD_TYPES[categoryId] || [];
  const cardType = cardTypes.find((type) => type.id === cardTypeId);
  
  // Get bank offers for this card type
  let bankOffers = [];
  if (BANK_OFFERS[categoryId] && BANK_OFFERS[categoryId][cardTypeId]) {
    bankOffers = [...BANK_OFFERS[categoryId][cardTypeId]];
  }

  // Sort bank offers
  const sortedBanks = [...bankOffers].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'fee-low') return (a.annualFee || 0) - (b.annualFee || 0);
    if (sortBy === 'fee-high') return (b.annualFee || 0) - (a.annualFee || 0);
    return 0;
  });

  // Handlers
  const handleApplyNow = (bank) => {
    setSelectedBank(bank);
    // Pre-fill form with user data if available
    if (user) {
      applicationFormik.resetForm({
        values: {
          ...applicationInitialValues,
          fullName: user.name || '',
          email: user.email || '',
          phone: user.phone || '',
          annualIncome: user.salary || '',
        },
      });
    } else {
      applicationFormik.resetForm();
    }
    setShowApplicationForm(true);
  };

  const handleViewDetails = (bank) => {
    setDetailBank(bank);
  };

  if (!category || !cardType) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/marketplace')}
            className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all"
          >
            Back to Marketplace
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const IconComponent = category.icon;

  return (
    <DashboardLayout>
      <div className="space-y-10 animate-in fade-in duration-500 pb-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-3 text-sm flex-wrap">
          <button
            onClick={() => navigate('/marketplace')}
            className="text-slate-500 hover:text-indigo-600 font-semibold transition-colors flex items-center gap-1"
          >
            <ChevronLeft size={16} />
            Marketplace
          </button>
          <ChevronRight size={16} className="text-slate-300" />
          <button
            onClick={() => navigate(`/marketplace/${categoryId}`)}
            className="text-slate-500 hover:text-indigo-600 font-semibold transition-colors"
          >
            {category.label}
          </button>
          <ChevronRight size={16} className="text-slate-300" />
          <span className="text-slate-900 font-bold">{cardType.name}</span>
        </div>

        {/* Header */}
        <header className="relative py-10 px-10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[40px] text-white overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-indigo-600/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
                <IconComponent size={28} strokeWidth={2.5} />
              </div>
              <div className="text-sm text-slate-300 font-semibold">
                {category.label}
              </div>
            </div>
            
            <h1 className="text-4xl font-black tracking-tight mb-4">{cardType.name}</h1>
            <p className="text-lg text-slate-300 font-medium max-w-2xl mb-6">
              {cardType.description}
            </p>

            <div className="flex flex-wrap gap-3">
              {cardType.minIncome > 0 && (
                <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm">
                  <IndianRupee size={16} className="text-emerald-400" />
                  <span className="text-sm font-bold">Min Income: ₹{cardType.minIncome.toLocaleString()}/mo</span>
                </div>
              )}
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm">
                <TrendingUp size={16} className="text-amber-400" />
                <span className="text-sm font-bold">{sortedBanks.length} Banks Available</span>
              </div>
            </div>
          </div>
        </header>

        {/* Filter & Sort Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-[28px] shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <Filter size={20} className="text-slate-400" />
            <h3 className="text-lg font-bold text-slate-900">Sort By:</h3>
            <div className="flex gap-2">
              {[
                { id: 'rating', label: 'Highest Rated' },
                { id: 'fee-low', label: 'Lowest Fee' },
                { id: 'fee-high', label: 'Highest Fee' },
              ].map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSortBy(option.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    sortBy === option.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <p className="text-sm text-slate-500 font-semibold">
            Showing {sortedBanks.length} results
          </p>
        </div>

        {/* Bank Cards Grid */}
        <section>
          {sortedBanks.length === 0 ? (
            <div className="bg-slate-50 p-16 rounded-[32px] text-center border border-slate-200">
              <AlertCircle size={48} className="text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600 text-lg font-bold mb-2">No Banks Available Yet</p>
              <p className="text-slate-500 font-medium">Check back soon for new offers.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {sortedBanks.map((bank) => (
                <div
                  key={bank.id}
                  className="group bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 hover:border-indigo-500 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left: Bank Info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-6 mb-6">
                        <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center p-3 border border-slate-100 flex-shrink-0">
                          <img 
                            src={bank.bankLogo} 
                            alt={bank.bankName}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                          <div className="hidden w-full h-full items-center justify-center text-slate-400 font-bold text-xs">
                            {bank.bankName.slice(0, 2)}
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-2xl font-bold text-slate-900 mb-1">{bank.cardName}</h3>
                              <p className="text-sm text-slate-500 font-semibold">{bank.bankName}</p>
                            </div>
                            
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 rounded-xl">
                              <Star size={16} className="text-amber-500 fill-amber-500" />
                              <span className="text-sm font-bold text-amber-700">{bank.rating}</span>
                              <span className="text-xs text-slate-400">({bank.reviewCount})</span>
                            </div>
                          </div>

                          {/* Key Details Grid */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                            <div>
                              <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Annual Fee</p>
                              <p className="text-lg font-bold text-slate-900">
                                {bank.annualFee === 0 ? 'FREE' : `₹${bank.annualFee.toLocaleString()}`}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Interest Rate</p>
                              <p className="text-sm font-bold text-slate-700">{bank.interestRate}</p>
                            </div>
                            <div>
                              <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Rewards</p>
                              <p className="text-sm font-bold text-slate-700">{bank.rewardPoints}</p>
                            </div>
                            <div>
                              <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">CIBIL Required</p>
                              <p className="text-lg font-bold text-indigo-600">{bank.cibilRequired}</p>
                            </div>
                          </div>

                          {/* Features List */}
                          <div className="mb-6">
                            <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-3">Key Features</p>
                            <div className="grid sm:grid-cols-2 gap-2">
                              {bank.features?.map((feature, index) => (
                                <div key={index} className="flex items-start gap-2">
                                  <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                                  <span className="text-sm text-slate-600 font-medium">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Eligibility Badge */}
                          {bank.incomeRequired > 0 && (
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold">
                              <IndianRupee size={14} />
                              Min Income: ₹{bank.incomeRequired.toLocaleString()}/month
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right: CTA */}
                    <div className="flex flex-col justify-between items-end gap-4 min-w-[200px]">
                      <button 
                        onClick={() => handleApplyNow(bank)}
                        className="w-full px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                      >
                        Apply Now
                        <ExternalLink size={16} />
                      </button>
                      <button
                        onClick={() => handleViewDetails(bank)}
                        className="w-full px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-all"
                      >
                        View Details
                      </button>
                      <p className="text-xs text-slate-400 text-center font-semibold">
                        Instant approval • Doorstep delivery
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Back Button */}
        <div className="flex justify-center pt-8">
          <button
            onClick={() => navigate(`/marketplace/${categoryId}`)}
            className="flex items-center gap-2 px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-all"
          >
            <ChevronLeft size={18} />
            Back to {category.label}
          </button>
        </div>

        {/* Application Form Modal */}
        {showApplicationForm && selectedBank && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-800 p-8 rounded-t-3xl sticky top-0 z-10 border-b border-white/15">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur">
                      <FileText size={32} className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white">Apply for {selectedBank.cardName}</h2>
                      <p className="text-indigo-100 text-sm mt-1">{selectedBank.bankName} • Instant Digital Application</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setShowApplicationForm(false);
                      setSelectedBank(null);
                      applicationFormik.resetForm();
                    }}
                    className="w-12 h-12 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all"
                  >
                    <X size={24} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-8 bg-slate-50/60">
                <form onSubmit={applicationFormik.handleSubmit} className="space-y-8">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <User size={24} className="text-indigo-600" />
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2">
                          Full Name (as per PAN) *
                        </label>
                        <div className="relative">
                          <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            name="fullName"
                            type="text"
                            value={applicationFormik.values.fullName}
                            onChange={applicationFormik.handleChange}
                            onBlur={applicationFormik.handleBlur}
                            required
                            placeholder="Enter your full name"
                            className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all"
                          />
                        </div>
                        {applicationFormik.touched.fullName && applicationFormik.errors.fullName && (
                          <p className="text-xs text-red-600 mt-2 font-semibold">{applicationFormik.errors.fullName}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            name="email"
                            type="email"
                            value={applicationFormik.values.email}
                            onChange={applicationFormik.handleChange}
                            onBlur={applicationFormik.handleBlur}
                            required
                            placeholder="your.email@example.com"
                            className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all"
                          />
                        </div>
                        {applicationFormik.touched.email && applicationFormik.errors.email && (
                          <p className="text-xs text-red-600 mt-2 font-semibold">{applicationFormik.errors.email}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2">
                          Mobile Number *
                        </label>
                        <div className="relative">
                          <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            name="phone"
                            type="tel"
                            value={applicationFormik.values.phone}
                            onChange={applicationFormik.handleChange}
                            onBlur={applicationFormik.handleBlur}
                            required
                            placeholder="+91 98765 43210"
                            className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all"
                          />
                        </div>
                        {applicationFormik.touched.phone && applicationFormik.errors.phone && (
                          <p className="text-xs text-red-600 mt-2 font-semibold">{applicationFormik.errors.phone}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2">
                          PAN Card Number *
                        </label>
                        <div className="relative">
                          <FileText size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            name="panCard"
                            type="text"
                            value={applicationFormik.values.panCard}
                            onChange={(e) => applicationFormik.setFieldValue('panCard', e.target.value.toUpperCase())}
                            onBlur={applicationFormik.handleBlur}
                            required
                            placeholder="ABCDE1234F"
                            maxLength="10"
                            className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all uppercase"
                          />
                        </div>
                        {applicationFormik.touched.panCard && applicationFormik.errors.panCard && (
                          <p className="text-xs text-red-600 mt-2 font-semibold">{applicationFormik.errors.panCard}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Employment & Income */}
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Briefcase size={24} className="text-indigo-600" />
                      Employment & Income Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2">
                          Employment Type *
                        </label>
                        <select
                          name="employmentType"
                          value={applicationFormik.values.employmentType}
                          onChange={applicationFormik.handleChange}
                          onBlur={applicationFormik.handleBlur}
                          required
                          className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all"
                        >
                          <option value="Salaried">Salaried</option>
                          <option value="Self-Employed">Self-Employed</option>
                          <option value="Business Owner">Business Owner</option>
                          <option value="Professional">Professional</option>
                        </select>
                        {applicationFormik.touched.employmentType && applicationFormik.errors.employmentType && (
                          <p className="text-xs text-red-600 mt-2 font-semibold">{applicationFormik.errors.employmentType}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2">
                          Occupation
                        </label>
                        <div className="relative">
                          <Briefcase size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            name="occupation"
                            type="text"
                            value={applicationFormik.values.occupation}
                            onChange={applicationFormik.handleChange}
                            onBlur={applicationFormik.handleBlur}
                            placeholder="e.g. Software Engineer"
                            className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2">
                          Annual Income (₹) *
                        </label>
                        <div className="relative">
                          <IndianRupee size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            name="annualIncome"
                            type="number"
                            value={applicationFormik.values.annualIncome}
                            onChange={applicationFormik.handleChange}
                            onBlur={applicationFormik.handleBlur}
                            required
                            placeholder="650000"
                            className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all"
                          />
                        </div>
                        {applicationFormik.touched.annualIncome && applicationFormik.errors.annualIncome && (
                          <p className="text-xs text-red-600 mt-2 font-semibold">{applicationFormik.errors.annualIncome}</p>
                        )}
                        {selectedBank.incomeRequired > 0 && (
                          <p className="text-xs text-slate-500 mt-1">
                            Minimum required: ₹{selectedBank.incomeRequired.toLocaleString()}/year
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2">
                          Existing Relationship with {selectedBank.bankName}?
                        </label>
                        <select
                          name="existingRelationship"
                          value={applicationFormik.values.existingRelationship}
                          onChange={applicationFormik.handleChange}
                          onBlur={applicationFormik.handleBlur}
                          className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all"
                        >
                          <option value="No">No</option>
                          <option value="Savings Account">Savings Account</option>
                          <option value="Current Account">Current Account</option>
                          <option value="Loan">Existing Loan</option>
                          <option value="Credit Card">Credit Card</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Address Information */}
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <MapPin size={24} className="text-indigo-600" />
                      Address Information
                    </h3>
                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2">
                          Residential Address
                        </label>
                        <div className="relative">
                          <MapPin size={18} className="absolute left-4 top-4 text-slate-400" />
                          <textarea
                            name="address"
                            value={applicationFormik.values.address}
                            onChange={applicationFormik.handleChange}
                            onBlur={applicationFormik.handleBlur}
                            rows="3"
                            placeholder="House No., Building Name, Street, Locality"
                            className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all resize-none"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-bold text-slate-900 mb-2">
                            City
                          </label>
                          <input
                            name="city"
                            type="text"
                            value={applicationFormik.values.city}
                            onChange={applicationFormik.handleChange}
                            onBlur={applicationFormik.handleBlur}
                            placeholder="Enter city name"
                            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-900 mb-2">
                            Pincode
                          </label>
                          <input
                            name="pincode"
                            type="text"
                            value={applicationFormik.values.pincode}
                            onChange={applicationFormik.handleChange}
                            onBlur={applicationFormik.handleBlur}
                            placeholder="400001"
                            maxLength="6"
                            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#120091] focus:border-transparent bg-white font-semibold hover:border-indigo-300 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Eligibility Check */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-indigo-200 rounded-2xl p-6">
                    <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <CheckCircle2 size={20} className="text-indigo-600" />
                      Eligibility Requirements
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        <span className="text-slate-700">CIBIL Score: <strong>{selectedBank.cibilRequired}+</strong></span>
                      </div>
                      {selectedBank.incomeRequired > 0 && (
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 size={16} className="text-emerald-500" />
                          <span className="text-slate-700">Min Income: <strong>₹{selectedBank.incomeRequired.toLocaleString()}/year</strong></span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        <span className="text-slate-700">Age: <strong>21-65 years</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        <span className="text-slate-700">PAN Card Required</span>
                      </div>
                    </div>
                  </div>

                  {/* Terms & Submit */}
                  <div className="space-y-4">
                    <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4">
                      <p className="text-sm text-amber-900 font-semibold flex items-start gap-2">
                        <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                        <span>
                          By submitting this application, you agree to share your information with {selectedBank.bankName} for processing. 
                          The bank will verify your details and may contact you for additional documents.
                        </span>
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <button
                        type="submit"
                        className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-lg shadow-indigo-500/30 font-bold text-lg"
                      >
                        <Send size={20} />
                        Submit Application
                      </button>
                      <button
                        type="button"
                        onClick={() => applicationFormik.resetForm()}
                        className="px-6 py-4 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-all font-bold"
                      >
                        Clear Form
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowApplicationForm(false);
                          setSelectedBank(null);
                          applicationFormik.resetForm();
                        }}
                        className="px-6 py-4 border-2 border-red-300 text-red-700 rounded-xl hover:bg-red-50 transition-all font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        <MarketplaceServiceDetailsModal
          open={Boolean(detailBank)}
          bank={detailBank}
          onClose={() => setDetailBank(null)}
          onApply={(bank) => {
            setDetailBank(null);
            handleApplyNow(bank);
          }}
        />
      </div>
    </DashboardLayout>
  );
};

export default MarketplaceBankListPage;
