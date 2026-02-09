/**
 * Complaints Page
 * Manage user complaints and support requests
 * Enterprise-grade fintech design with simplified UX
 */

import React, { useState, useMemo } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { 
  AlertCircle, Plus, Clock, CheckCircle, XCircle, Send, FileText, 
  Building2, X, Upload, Image, File, Calendar, ChevronDown, Eye 
} from 'lucide-react';
import { MOCK_COMPLAINTS, COMPLAINT_STATUS, MOCK_USER_ACTIVE_SERVICES } from '../../../constants/mockData';

const ComplaintsPage = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState(MOCK_COMPLAINTS);
  const [selectedTab, setSelectedTab] = useState('all');
  const [showNewComplaintForm, setShowNewComplaintForm] = useState(false);
  const [expandedComplaint, setExpandedComplaint] = useState(null);

  // Temporary - Will be replaced with API response from backend
  const userServices = useMemo(() => MOCK_USER_ACTIVE_SERVICES, []);

  if (!user) return null;

  // Filter complaints
  const filteredComplaints = complaints.filter((complaint) => {
    if (selectedTab === 'all') return true;
    return complaint.status.toLowerCase() === selectedTab.toLowerCase();
  });

  // Get status stats
  const statusStats = {
    OPEN: complaints.filter((c) => c.status === 'OPEN').length,
    IN_PROGRESS: complaints.filter((c) => c.status === 'IN_PROGRESS').length,
    RESOLVED: complaints.filter((c) => c.status === 'RESOLVED').length,
  };

  const complaintSchema = Yup.object({
    serviceId: Yup.string().required('Please select a service'),
    title: Yup.string().min(5, 'Title must be at least 5 characters').required('Title is required'),
    description: Yup.string().min(20, 'Description must be at least 20 characters').required('Description is required'),
    attachments: Yup.array(),
  });

  const complaintFormik = useFormik({
    initialValues: {
      serviceId: '',
      title: '',
      description: '',
      attachments: [],
    },
    validationSchema: complaintSchema,
    onSubmit: (values, { resetForm }) => {
      const selectedService = userServices.find(s => s.id === values.serviceId);

      const newComplaint = {
        id: `COMP-${String(complaints.length + 1).padStart(3, '0')}`,
        userId: user.id,
        bankName: selectedService?.bankName || '',
        serviceName: selectedService?.serviceName || '',
        serviceId: selectedService?.serviceId || '',
        title: values.title,
        description: values.description,
        status: 'OPEN',
        priority: 3,
        createdAt: new Date().toLocaleDateString('en-IN'),
        updatedAt: new Date().toLocaleDateString('en-IN'),
        resolution: null,
        attachments: values.attachments.map(f => f.name),
      };

      setComplaints([newComplaint, ...complaints]);
      resetForm();
      setShowNewComplaintForm(false);
    },
  });

  // File upload handler
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => {
      const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
      const maxSize = 5 * 1024 * 1024; // 5MB
      
      if (!validTypes.includes(file.type)) {
        alert(`${file.name} is not a valid file type. Only JPG, PNG, and PDF are allowed.`);
        return false;
      }
      if (file.size > maxSize) {
        alert(`${file.name} exceeds 5MB size limit.`);
        return false;
      }
      return true;
    });

    complaintFormik.setFieldValue('attachments', [
      ...complaintFormik.values.attachments,
      ...validFiles,
    ]);
  };

  const removeAttachment = (index) => {
    complaintFormik.setFieldValue(
      'attachments',
      complaintFormik.values.attachments.filter((_, i) => i !== index)
    );
  };

  const toggleComplaint = (complaintId) => {
    setExpandedComplaint(expandedComplaint === complaintId ? null : complaintId);
  };

  const truncateText = (text, maxLength = 80) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Complaints</h1>
            <p className="text-slate-500 mt-2">Track and manage your service complaints</p>
          </div>
          <button
            onClick={() => setShowNewComplaintForm(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-lg shadow-indigo-500/30 font-bold whitespace-nowrap"
          >
            <Plus size={20} />
            Raise New Complaint
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl border border-red-200 p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-700 text-sm font-bold uppercase tracking-wide">Open</p>
                <p className="text-4xl font-black text-red-600 mt-2">{statusStats.OPEN}</p>
                <p className="text-xs text-red-600 mt-1 font-medium">Pending Review</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-red-600 bg-opacity-10 flex items-center justify-center">
                <AlertCircle size={32} className="text-red-600" />
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl border border-amber-200 p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-700 text-sm font-bold uppercase tracking-wide">In Progress</p>
                <p className="text-4xl font-black text-amber-600 mt-2">{statusStats.IN_PROGRESS}</p>
                <p className="text-xs text-amber-600 mt-1 font-medium">Under Review</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-amber-600 bg-opacity-10 flex items-center justify-center">
                <Clock size={32} className="text-amber-600" />
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border border-green-200 p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-700 text-sm font-bold uppercase tracking-wide">Resolved</p>
                <p className="text-4xl font-black text-green-600 mt-2">{statusStats.RESOLVED}</p>
                <p className="text-xs text-green-600 mt-1 font-medium">Successfully Closed</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-green-600 bg-opacity-10 flex items-center justify-center">
                <CheckCircle size={32} className="text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 bg-slate-100 p-2 rounded-2xl overflow-x-auto">
          {['all', 'OPEN', 'IN_PROGRESS', 'RESOLVED'].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-6 py-3 font-bold rounded-xl whitespace-nowrap transition-all ${
                selectedTab === tab
                  ? 'bg-white text-indigo-600 shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              {tab === 'all'
                ? 'All Complaints'
                : tab === 'IN_PROGRESS'
                  ? 'In Progress'
                  : tab.charAt(0).toUpperCase() + tab.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        {/* Complaints List - Card Based Design with Progressive Disclosure */}
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredComplaints.length > 0 ? (
              filteredComplaints.map((complaint, index) => {
                const isExpanded = expandedComplaint === complaint.id;
                return (
                <motion.div
                  key={complaint.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`bg-white rounded-3xl border-2 p-8 transition-all duration-300 cursor-pointer ${
                    isExpanded 
                      ? 'border-indigo-400 shadow-2xl ring-4 ring-indigo-100' 
                      : 'border-slate-200 hover:shadow-xl hover:border-indigo-200'
                  }`}
                  onClick={() => toggleComplaint(complaint.id)}
                >
                  <div className="flex items-start justify-between gap-6">
                    {/* Left: Icon & Main Info */}
                    <div className="flex gap-6 flex-1 min-w-0">
                      {/* Status Icon */}
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                        complaint.status === 'OPEN' 
                          ? 'bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200' 
                          : complaint.status === 'IN_PROGRESS'
                          ? 'bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-200'
                          : 'bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200'
                      }`}>
                        {complaint.status === 'OPEN' && <AlertCircle size={32} className="text-red-600" />}
                        {complaint.status === 'IN_PROGRESS' && <Clock size={32} className="text-amber-600" />}
                        {complaint.status === 'RESOLVED' && <CheckCircle size={32} className="text-green-600" />}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        {/* Title & Status Badge */}
                        <div className="flex items-start gap-3 mb-3">
                          <h3 className={`text-2xl font-bold flex-1 transition-colors ${
                            isExpanded ? 'text-indigo-600' : 'text-slate-900'
                          }`}>
                            {complaint.title}
                          </h3>
                          <span
                            className={`text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap ${
                              complaint.status === 'OPEN'
                                ? 'bg-red-100 text-red-700 border-2 border-red-200'
                                : complaint.status === 'IN_PROGRESS'
                                ? 'bg-amber-100 text-amber-700 border-2 border-amber-200'
                                : 'bg-green-100 text-green-700 border-2 border-green-200'
                            }`}
                          >
                            {COMPLAINT_STATUS[complaint.status]?.label || complaint.status}
                          </span>
                        </div>

                        {/* Bank/Service Name */}
                        <div className="flex items-center gap-2 mb-3">
                          <Building2 size={18} className="text-slate-400" />
                          <p className="text-lg font-bold text-slate-700">
                            {complaint.bankName}
                            {complaint.serviceName && (
                              <span className="text-slate-500 font-normal"> • {complaint.serviceName}</span>
                            )}
                          </p>
                        </div>

                        {/* Description - Truncated or Full */}
                        <p className="text-slate-600 leading-relaxed mb-3">
                          {isExpanded ? complaint.description : truncateText(complaint.description)}
                        </p>

                        {/* Basic Info - Always Visible */}
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar size={16} className="text-slate-500" />
                          <span className="text-slate-500 font-medium">
                            <strong className="text-slate-900">{complaint.createdAt}</strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Expand/Collapse Icon */}
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isExpanded ? 'bg-indigo-100' : 'bg-slate-100'
                      }`}>
                        <ChevronDown size={24} className={isExpanded ? 'text-indigo-600' : 'text-slate-500'} />
                      </div>
                    </motion.div>
                  </div>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 mt-6 border-t-2 border-slate-100 space-y-6">
                          {/* Complaint Details Section */}
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                              <FileText size={18} className="text-indigo-600" />
                              Complaint Details
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Complaint ID</p>
                                <p className="text-lg font-mono font-bold text-slate-900">{complaint.id}</p>
                              </div>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Created Date</p>
                                <p className="text-lg font-bold text-slate-900">{complaint.createdAt}</p>
                              </div>
                              {complaint.updatedAt && complaint.updatedAt !== complaint.createdAt && (
                                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Last Updated</p>
                                  <p className="text-lg font-bold text-slate-900">{complaint.updatedAt}</p>
                                </div>
                              )}
                              {complaint.status === 'RESOLVED' && complaint.updatedAt && (
                                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 border-2 border-green-200">
                                  <p className="text-xs font-bold text-green-700 uppercase tracking-wide mb-1">Resolved Date</p>
                                  <p className="text-lg font-bold text-green-900">{complaint.updatedAt}</p>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Status Timeline/Messages */}
                          {complaint.status === 'IN_PROGRESS' && (
                            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-5">
                              <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-xl bg-amber-200 flex items-center justify-center flex-shrink-0">
                                  <Clock size={20} className="text-amber-700" />
                                </div>
                                <div>
                                  <p className="font-bold text-amber-900 mb-2">Status Update</p>
                                  <p className="text-sm text-amber-800 leading-relaxed">
                                    Your complaint is currently being reviewed by {complaint.bankName}. 
                                    Our team is actively working on resolving this issue. You'll receive an update within 2-3 business days.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Resolution Message */}
                          {complaint.resolution && (
                            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-5">
                              <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-xl bg-green-200 flex items-center justify-center flex-shrink-0">
                                  <CheckCircle size={20} className="text-green-700" />
                                </div>
                                <div className="flex-1">
                                  <p className="font-bold text-green-900 mb-2">Resolution</p>
                                  <p className="text-sm text-green-800 leading-relaxed">{complaint.resolution}</p>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Attached Files (if any) */}
                          {complaint.attachments && complaint.attachments.length > 0 && (
                            <div>
                              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <Upload size={18} className="text-indigo-600" />
                                Attached Files
                              </h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {complaint.attachments.map((file, idx) => (
                                  <div
                                    key={idx}
                                    className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-indigo-50 hover:border-indigo-300 transition-all cursor-pointer group"
                                  >
                                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-200 transition-colors">
                                      {file.toLowerCase().endsWith('.pdf') ? (
                                        <File size={24} className="text-indigo-600" />
                                      ) : (
                                        <Image size={24} className="text-indigo-600" />
                                      )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm font-bold text-slate-900 truncate">{file}</p>
                                      <p className="text-xs text-slate-500 mt-0.5">Click to view</p>
                                    </div>
                                    <Eye size={18} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Info Notice */}
                          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
                            <p className="text-xs text-blue-900 font-medium flex items-start gap-2">
                              <AlertCircle size={16} className="flex-shrink-0 mt-0.5 text-blue-600" />
                              <span>
                                This complaint is being handled by {complaint.bankName}. 
                                You will receive email notifications for any status updates.
                              </span>
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-white rounded-3xl border-2 border-slate-200 shadow-sm"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-green-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={48} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  No {selectedTab === 'all' ? '' : selectedTab.toLowerCase()} Complaints
                </h3>
                <p className="text-slate-600 text-lg">All issues have been resolved!</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* New Complaint Modal */}
        <AnimatePresence>
          {showNewComplaintForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setShowNewComplaintForm(false);
                  complaintFormik.resetForm();
                }
              }}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ duration: 0.3, type: 'spring' }}
                className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 p-8 rounded-t-3xl sticky top-0 z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                        <FileText size={32} className="text-white" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-black text-white">Raise New Complaint</h2>
                        <p className="text-indigo-100 text-sm mt-1">We're here to help resolve your issues</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setShowNewComplaintForm(false);
                        complaintFormik.resetForm();
                      }}
                      className="w-12 h-12 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all hover:rotate-90 duration-300"
                    >
                      <X size={28} className="text-white" />
                    </button>
                  </div>
                </div>

                {/* Modal Body */}
                <div className="p-8">
                  <form onSubmit={complaintFormik.handleSubmit} className="space-y-7">
                    {/* Service Selection */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
                        <Building2 size={18} className="text-indigo-600" />
                        Select Service / Bank *
                      </label>
                      <select
                        name="serviceId"
                        value={complaintFormik.values.serviceId}
                        onChange={complaintFormik.handleChange}
                        onBlur={complaintFormik.handleBlur}
                        required
                        className="w-full px-5 py-4 border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50 font-semibold text-slate-900 hover:border-indigo-300 transition-all"
                      >
                        <option value="">Choose from your availed services</option>
                        {userServices.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.bankName} - {service.serviceName} ({service.status})
                          </option>
                        ))}
                      </select>
                      {complaintFormik.touched.serviceId && complaintFormik.errors.serviceId && (
                        <p className="text-xs text-red-600 mt-2 font-semibold">{complaintFormik.errors.serviceId}</p>
                      )}
                      <p className="text-xs text-slate-500 mt-2 ml-1">Only your active services are shown</p>
                    </div>

                    {/* Complaint Title */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
                        <AlertCircle size={18} className="text-indigo-600" />
                        Complaint Title *
                      </label>
                      <input
                        type="text"
                        name="title"
                        value={complaintFormik.values.title}
                        onChange={complaintFormik.handleChange}
                        onBlur={complaintFormik.handleBlur}
                        required
                        placeholder="e.g., Delayed EMI Processing, Incorrect Charges, Poor Service"
                        className="w-full px-5 py-4 border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50 font-semibold text-slate-900 placeholder:text-slate-400 hover:border-indigo-300 transition-all"
                      />
                      {complaintFormik.touched.title && complaintFormik.errors.title && (
                        <p className="text-xs text-red-600 mt-2 font-semibold">{complaintFormik.errors.title}</p>
                      )}
                    </div>

                    {/* Description */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
                        <FileText size={18} className="text-indigo-600" />
                        Detailed Description *
                      </label>
                      <textarea
                        name="description"
                        value={complaintFormik.values.description}
                        onChange={complaintFormik.handleChange}
                        onBlur={complaintFormik.handleBlur}
                        required
                        rows="5"
                        placeholder="Provide detailed information about your complaint. Include dates, transaction IDs, and any relevant information that can help us resolve your issue faster."
                        className="w-full px-5 py-4 border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50 font-medium text-slate-900 placeholder:text-slate-400 resize-none hover:border-indigo-300 transition-all"
                      />
                      <div className="flex justify-between mt-2 text-xs">
                        <span className="text-slate-500 ml-1">{complaintFormik.values.description.length} characters</span>
                        <span className="text-slate-400">Min 20 characters recommended</span>
                      </div>
                      {complaintFormik.touched.description && complaintFormik.errors.description && (
                        <p className="text-xs text-red-600 mt-2 font-semibold">{complaintFormik.errors.description}</p>
                      )}
                    </div>

                    {/* File Upload */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
                        <Upload size={18} className="text-indigo-600" />
                        Attach Files (Optional)
                      </label>
                      <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/30 transition-all">
                        <input
                          type="file"
                          id="file-upload"
                          multiple
                          accept=".jpg,.jpeg,.png,.pdf"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="file-upload"
                          className="flex flex-col items-center gap-3 cursor-pointer"
                        >
                          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center">
                            <Upload size={32} className="text-indigo-600" />
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-bold text-slate-900">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              JPG, PNG or PDF (max 5MB per file)
                            </p>
                          </div>
                        </label>
                      </div>

                      {/* Attached Files List */}
                      {complaintFormik.values.attachments.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-4 space-y-2"
                        >
                          {complaintFormik.values.attachments.map((file, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 20 }}
                              className="flex items-center gap-3 p-3 bg-white border-2 border-slate-200 rounded-xl"
                            >
                              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0">
                                {file.type.startsWith('image/') ? (
                                  <Image size={20} className="text-indigo-600" />
                                ) : (
                                  <File size={20} className="text-indigo-600" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-slate-900 truncate">
                                  {file.name}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {(file.size / 1024).toFixed(1)} KB
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeAttachment(index)}
                                className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center transition-colors flex-shrink-0"
                              >
                                <X size={16} className="text-red-600" />
                              </button>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </div>

                    {/* Info Notice */}
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
                      <p className="text-sm text-blue-900 font-medium flex items-start gap-2">
                        <AlertCircle size={18} className="flex-shrink-0 mt-0.5 text-blue-600" />
                        <span>
                          Your complaint will be forwarded to the bank for review. You'll receive updates via email and on this dashboard. Average resolution time is 3-5 business days.
                        </span>
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-2">
                      <button
                        type="submit"
                        className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-2xl hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-lg shadow-indigo-500/30 font-bold text-lg hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Send size={20} />
                        Submit Complaint
                      </button>
                      <button
                        type="button"
                        onClick={() => complaintFormik.resetForm()}
                        className="px-6 py-4 border-2 border-slate-300 text-slate-700 rounded-2xl hover:bg-slate-50 transition-all font-bold"
                      >
                        Clear
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
};

export default ComplaintsPage;
