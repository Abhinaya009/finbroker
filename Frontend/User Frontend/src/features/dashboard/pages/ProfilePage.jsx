/**
 * Profile Page
 * Enterprise profile settings (JSX)
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../../../hooks/useAuth';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  Briefcase,
  IndianRupee,
  ShieldCheck,
  Camera,
  Upload,
  Check,
  Lock,
  Hash,
  Users,
  FileText,
} from 'lucide-react';

const TAB_OPTIONS = ['PERSONAL', 'FINANCIAL', 'KYC'];
const INTEREST_OPTIONS = [
  'Loans',
  'Credit Cards',
  'Savings',
  'Mutual Funds',
  'Insurance',
  'Gold',
  'Real Estate',
];

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('PERSONAL');
  const [formData, setFormData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordFeedback, setPasswordFeedback] = useState(null);
  const [kycMessage, setKycMessage] = useState('');
  const [kycMessageType, setKycMessageType] = useState('success');
  const profileUploadRef = useRef(null);
  const kycDocUploadRef = useRef(null);
  const kycSelfieUploadRef = useRef(null);

  const normalizeKycStatus = (status) => {
    const value = (status || '').toString().toUpperCase();
    if (value === 'VERIFIED') return 'VERIFIED';
    if (value === 'REJECTED') return 'REJECTED';
    if (value === 'IN_REVIEW' || value === 'PENDING') return 'IN_REVIEW';
    return 'NOT_SUBMITTED';
  };

  useEffect(() => {
    if (!user) return;

    setFormData({
      fullName: user.fullName || user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      gender: user.gender || '',
      occupation: user.occupation || '',
      income: user.income || user.salary || 0,
      interests: user.interests || [],
      kycStatus: normalizeKycStatus(user.kycStatus || user.kyc_status),
      profileImageUrl: user.profileImageUrl || user.profileImage || '',
      kycDocumentUrl: user.kycDocumentUrl || user.kycImageUrl || '',
      kycDocumentName: user.kycDocumentName || '',
      kycDocType: user.kycDocType || '',
      kycDocNumber: user.kycDocNumber || '',
      kycSelfieUrl: user.kycSelfieUrl || '',
      cibilScore: user.cibilScore || 0,
      existingLoans: user.existingLoans || 0,
      salary: user.salary || user.income || 0,
    });
  }, [user]);

  const completionPercent = useMemo(() => {
    if (!formData) return 0;
    const fields = [
      formData.fullName,
      formData.phone,
      formData.gender,
      formData.occupation,
      formData.income,
      formData.interests?.length,
      formData.kycDocType,
      formData.kycSelfieUrl,
    ];
    const completed = fields.filter((value) => !!value).length;
    return Math.round((completed / fields.length) * 100);
  }, [formData]);

  const profileInitials = useMemo(() => {
    if (!formData?.fullName) return 'FB';
    return formData.fullName
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }, [formData?.fullName]);

  const kycStatusLabels = {
    NOT_SUBMITTED: 'Not submitted',
    IN_REVIEW: 'In review',
    VERIFIED: 'Verified',
    REJECTED: 'Rejected',
  };

  const toggleInterest = (interest) => {
    setFormData((prev) => {
      const interests = prev.interests.includes(interest)
        ? prev.interests.filter((item) => item !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests };
    });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleProfileUploadClick = () => {
    if (profileUploadRef.current) {
      profileUploadRef.current.click();
    }
  };

  const handleProfileFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    handleInputChange('profileImageUrl', previewUrl);
    try {
      await updateProfile({ profileImageUrl: previewUrl, profileImage: previewUrl });
      setSaveMessage('Profile photo updated.');
      setTimeout(() => setSaveMessage(''), 2000);
    } catch (error) {
      setSaveMessage('Unable to update profile photo.');
      setTimeout(() => setSaveMessage(''), 2000);
    }
  };

  const handleSave = async () => {
    if (!formData) return;
    setSaving(true);
    setSaveMessage('');

    // Temporary dummy user data
    // Will be replaced with API response from backend
    const payload = {
      fullName: formData.fullName,
      name: formData.fullName,
      phone: formData.phone,
      gender: formData.gender,
      occupation: formData.occupation,
      income: formData.income,
      interests: formData.interests,
      kycStatus: formData.kycStatus,
      kyc_status: formData.kycStatus,
      profileImageUrl: formData.profileImageUrl,
      profileImage: formData.profileImageUrl,
      kycDocumentUrl: formData.kycDocumentUrl,
      kycDocumentName: formData.kycDocumentName,
      kycDocType: formData.kycDocType,
      kycDocNumber: formData.kycDocNumber,
      kycSelfieUrl: formData.kycSelfieUrl,
      salary: formData.income,
    };

    try {
      await updateProfile(payload);
      setSaveMessage('Changes saved successfully.');
    } catch (error) {
      setSaveMessage('Unable to save changes. Please try again.');
    } finally {
      setSaving(false);
      setTimeout(() => setSaveMessage(''), 2400);
    }
  };

  const isKycLocked = formData?.kycStatus === 'IN_REVIEW' || formData?.kycStatus === 'VERIFIED';
  const kycStatusText = kycStatusLabels[formData?.kycStatus] || 'Not submitted';
  const isKycRejected = formData?.kycStatus === 'REJECTED';

  const passwordSchema = Yup.object({
    currentPassword: Yup.string().required('Current password is required.'),
    newPassword: Yup.string()
      .min(8, 'Password must be at least 8 characters.')
      .required('New password is required.'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('newPassword')], 'Passwords do not match.')
      .required('Confirm the new password.'),
  });

  const passwordFormik = useFormik({
    initialValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
    validationSchema: passwordSchema,
    onSubmit: async (values, { resetForm }) => {
      setPasswordFeedback(null);
      if (values.currentPassword === values.newPassword) {
        setPasswordFeedback({ type: 'error', text: 'New password must be different.' });
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 700));
      setPasswordFeedback({ type: 'success', text: 'Password updated successfully.' });
      setTimeout(() => {
        resetForm();
        setShowPasswordModal(false);
        setPasswordFeedback(null);
      }, 1100);
    },
  });

  const kycSchema = Yup.object({
    documentType: Yup.string().required('Select a document type.'),
    documentNumber: Yup.string().required('Enter a document number.'),
    documentFile: Yup.mixed().required('Upload your document.'),
    selfieFile: Yup.mixed().required('Upload a recent photo.'),
  });

  const kycFormik = useFormik({
    enableReinitialize: true,
    initialValues: {
      documentType: formData?.kycDocType || '',
      documentNumber: formData?.kycDocNumber || '',
      documentFile: formData?.kycDocumentName || '',
      selfieFile: formData?.kycSelfieUrl || '',
    },
    validationSchema: kycSchema,
    onSubmit: async (values) => {
      if (isKycLocked) return;
      setKycMessage('');
      setKycMessageType('success');
      const nextStatus = 'IN_REVIEW';
      const payload = {
        kycDocType: values.documentType,
        kycDocNumber: values.documentNumber,
        kycDocumentName: formData.kycDocumentName,
        kycDocumentUrl: formData.kycDocumentUrl,
        kycSelfieUrl: formData.kycSelfieUrl,
        kycStatus: nextStatus,
        kyc_status: nextStatus,
      };
      try {
        await updateProfile(payload);
        setFormData((prev) => ({ ...prev, ...payload }));
        setKycMessage('KYC submitted. We will update you once reviewed.');
        setTimeout(() => setKycMessage(''), 2400);
      } catch (error) {
        setKycMessageType('error');
        setKycMessage('Unable to submit KYC. Please try again.');
        setTimeout(() => setKycMessage(''), 2400);
      }
    },
  });

  if (!user || !formData) return null;

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-10 animate-in fade-in duration-500 pb-20">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Profile Settings</h1>
            <p className="text-slate-500 mt-1 font-medium">
              Manage your identity, financial preferences, and KYC verification.
            </p>
          </div>
          <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-100 flex gap-1">
            {TAB_OPTIONS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-xl text-xs font-black tracking-widest uppercase transition-all ${
                  activeTab === tab
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-10 rounded-[48px] shadow-sm border border-slate-100 text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
                <div
                  className="h-full bg-indigo-600 transition-all duration-1000"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>

              <div className="relative inline-block mb-8 mt-4">
                <div className="w-32 h-32 bg-indigo-600 rounded-[40px] flex items-center justify-center text-white text-4xl font-black mx-auto shadow-2xl shadow-indigo-200 rotate-3 group-hover:rotate-0 transition-transform overflow-hidden">
                  {formData.profileImageUrl ? (
                    <img
                      src={formData.profileImageUrl}
                      className="w-full h-full object-cover rounded-[40px]"
                      alt="Profile"
                    />
                  ) : (
                    profileInitials
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleProfileUploadClick}
                  className="absolute -bottom-3 -right-3 p-3 bg-white rounded-2xl shadow-xl border border-slate-100 text-indigo-600 hover:scale-110 transition-transform"
                >
                  <Camera size={20} />
                </button>
                <input
                  ref={profileUploadRef}
                  type="file"
                  accept="image/*"
                  onChange={handleProfileFileChange}
                  className="hidden"
                />
              </div>

              <h2 className="text-2xl font-bold text-slate-900">{formData.fullName || 'FinBroker Client'}</h2>
              <p className="text-slate-500 font-medium mb-6">{formData.email}</p>

              <div
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold shadow-sm ${
                  formData.kycStatus === 'VERIFIED'
                    ? 'bg-emerald-50 text-emerald-600'
                    : formData.kycStatus === 'REJECTED'
                    ? 'bg-rose-50 text-rose-600'
                    : 'bg-amber-50 text-amber-600'
                }`}
              >
                <ShieldCheck size={16} /> {kycStatusText} Verification
              </div>

              <div className="mt-10 pt-10 border-t border-slate-50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                    Profile Strength
                  </span>
                  <span className="text-xs font-black text-indigo-600">{completionPercent}%</span>
                </div>
                <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full"
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-4 italic">
                  A 100% complete profile increases approval confidence significantly.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-8 space-y-10">
            <AnimatePresence mode="wait">
            {activeTab === 'PERSONAL' && (
              <motion.div
                key="personal"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.2 }}
                className="bg-white p-10 rounded-[48px] shadow-sm border border-slate-100"
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                  <User className="text-indigo-600" /> Personal Details
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Full Name (Read Only)
                    </label>
                    <div className="relative group">
                      <User
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors"
                        size={20}
                      />
                      <input
                        type="text"
                        value={formData.fullName}
                        readOnly
                        className="w-full pl-14 pr-6 py-4 rounded-3xl bg-slate-100 border border-transparent text-slate-500 cursor-not-allowed outline-none font-semibold"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Email ID (Read Only)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                      <input
                        type="email"
                        value={formData.email}
                        readOnly
                        className="w-full pl-14 pr-6 py-4 rounded-3xl bg-slate-100 border border-transparent text-slate-500 cursor-not-allowed outline-none font-semibold"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Phone Number
                    </label>
                    <div className="relative group">
                      <Phone
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors"
                        size={20}
                      />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(event) => handleInputChange('phone', event.target.value)}
                        className="w-full pl-14 pr-6 py-4 rounded-3xl bg-slate-50 border border-transparent focus:bg-white focus:border-indigo-500 outline-none transition-all font-semibold"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Gender
                    </label>
                    <div className="relative group">
                      <Users
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors"
                        size={20}
                      />
                      <select
                        value={formData.gender}
                        onChange={(event) => handleInputChange('gender', event.target.value)}
                        className="w-full pl-14 pr-6 py-4 rounded-3xl bg-slate-50 border border-transparent focus:bg-white focus:border-indigo-500 outline-none transition-all font-semibold appearance-none"
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mt-12 space-y-4">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                    Security
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPasswordModal(true)}
                    className="flex items-center gap-3 px-6 py-4 bg-slate-50 text-slate-700 rounded-3xl font-bold hover:bg-slate-100 transition-all border border-slate-100"
                  >
                    <Lock size={18} /> Change Password
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'FINANCIAL' && (
              <motion.div
                key="financial"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.2 }}
                className="bg-white p-10 rounded-[48px] shadow-sm border border-slate-100"
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                  <Briefcase className="text-indigo-600" /> Professional & Interests
                </h3>
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Current Occupation
                    </label>
                    <div className="relative group">
                      <Briefcase
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors"
                        size={20}
                      />
                      <input
                        type="text"
                        value={formData.occupation}
                        onChange={(event) => handleInputChange('occupation', event.target.value)}
                        placeholder="e.g. Software Engineer"
                        className="w-full pl-14 pr-6 py-4 rounded-3xl bg-slate-50 border border-transparent focus:bg-white focus:border-indigo-500 outline-none transition-all font-semibold"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Annual Income (₹)
                    </label>
                    <div className="relative group">
                      <IndianRupee
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors"
                        size={20}
                      />
                      <input
                        type="number"
                        value={formData.income}
                        onChange={(event) => handleInputChange('income', Number(event.target.value))}
                        className="w-full pl-14 pr-6 py-4 rounded-3xl bg-slate-50 border border-transparent focus:bg-white focus:border-indigo-500 outline-none transition-all font-semibold"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                    Financial Service Preferences
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {INTEREST_OPTIONS.map((interest) => (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all flex items-center gap-2 border ${
                          formData.interests.includes(interest)
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100'
                            : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300'
                        }`}
                      >
                        {formData.interests.includes(interest) && <Check size={14} />}
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'KYC' && (
              <motion.div
                key="kyc"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.2 }}
                className="bg-white p-10 rounded-[48px] shadow-sm border border-slate-100"
              >
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                    <Upload className="text-indigo-600" /> Identity Verification
                  </h3>
                  <span
                    className={`px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-tighter ${
                      formData.kycStatus === 'VERIFIED'
                        ? 'bg-emerald-50 text-emerald-600'
                        : formData.kycStatus === 'REJECTED'
                        ? 'bg-rose-50 text-rose-600'
                        : 'bg-amber-50 text-amber-600'
                    }`}
                  >
                    Status: {kycStatusText}
                  </span>
                </div>

                <div className="mb-8 grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-slate-100 bg-slate-50 p-6">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Current Document</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">
                      {formData.kycDocType ? `${formData.kycDocType} • ${formData.kycDocNumber}` : 'No document submitted'}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {formData.kycDocumentName || 'Awaiting upload'}
                    </p>
                  </div>
                  <div className="rounded-3xl border border-slate-100 bg-slate-50 p-6">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Submission Notes</p>
                    <p className="mt-2 text-sm text-slate-600">
                      {isKycLocked
                        ? 'Your documents are being reviewed. Editing is disabled for now.'
                        : isKycRejected
                        ? 'Your submission was rejected. Please re-upload with clear images.'
                        : 'Submit your documents once to begin verification.'}
                    </p>
                  </div>
                </div>

                <form onSubmit={kycFormik.handleSubmit} className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Upload a clear Government-issued ID and a recent photo. Files are encrypted and reviewed by our compliance team.
                    </p>

                    <div className="space-y-4">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                        Document Type
                      </label>
                      <div className="relative">
                        <FileText className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                        <select
                          name="documentType"
                          value={kycFormik.values.documentType}
                          onChange={kycFormik.handleChange}
                          onBlur={kycFormik.handleBlur}
                          disabled={isKycLocked}
                          className={`w-full pl-12 pr-6 py-4 rounded-3xl border border-transparent outline-none transition-all font-semibold appearance-none ${
                            isKycLocked ? 'bg-slate-100 text-slate-500 cursor-not-allowed' : 'bg-slate-50 focus:bg-white focus:border-indigo-500'
                          }`}
                        >
                          <option value="">Select document</option>
                          <option value="PAN">PAN</option>
                          <option value="Aadhaar">Aadhaar</option>
                          <option value="Passport">Passport</option>
                        </select>
                      </div>
                      {kycFormik.touched.documentType && kycFormik.errors.documentType && (
                        <p className="text-xs text-red-600 font-semibold">{kycFormik.errors.documentType}</p>
                      )}
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                        Document Number
                      </label>
                      <div className="relative">
                        <Hash className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                        <input
                          name="documentNumber"
                          value={kycFormik.values.documentNumber}
                          onChange={kycFormik.handleChange}
                          onBlur={kycFormik.handleBlur}
                          disabled={isKycLocked}
                          placeholder="Enter document number"
                          className={`w-full pl-12 pr-6 py-4 rounded-3xl border border-transparent outline-none transition-all font-semibold ${
                            isKycLocked ? 'bg-slate-100 text-slate-500 cursor-not-allowed' : 'bg-slate-50 focus:bg-white focus:border-indigo-500'
                          }`}
                        />
                      </div>
                      {kycFormik.touched.documentNumber && kycFormik.errors.documentNumber && (
                        <p className="text-xs text-red-600 font-semibold">{kycFormik.errors.documentNumber}</p>
                      )}
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                        Upload Document
                      </label>
                      <button
                        type="button"
                        onClick={() => kycDocUploadRef.current?.click()}
                        disabled={isKycLocked}
                        className={`p-6 border-2 border-dashed rounded-[32px] flex flex-col items-center justify-center gap-3 transition-all w-full ${
                          isKycLocked
                            ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'border-slate-200 hover:border-indigo-200 bg-slate-50/50'
                        }`}
                      >
                        <Upload size={28} className="text-indigo-600" />
                        <div className="text-center">
                          <p className="font-black text-slate-900">{formData.kycDocumentName || 'Choose file'}</p>
                          <p className="text-xs text-slate-400 mt-1">PNG, JPG or PDF up to 10MB</p>
                        </div>
                      </button>
                      <input
                        ref={kycDocUploadRef}
                        type="file"
                        accept=".png,.jpg,.jpeg,.pdf,image/*"
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (!file) return;
                          const previewUrl = URL.createObjectURL(file);
                          setFormData((prev) => ({
                            ...prev,
                            kycDocumentUrl: previewUrl,
                            kycDocumentName: file.name,
                          }));
                          kycFormik.setFieldValue('documentFile', file);
                        }}
                        className="hidden"
                      />
                      {kycFormik.touched.documentFile && kycFormik.errors.documentFile && (
                        <p className="text-xs text-red-600 font-semibold">{kycFormik.errors.documentFile}</p>
                      )}
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                        Upload Recent Photo
                      </label>
                      <button
                        type="button"
                        onClick={() => kycSelfieUploadRef.current?.click()}
                        disabled={isKycLocked}
                        className={`p-6 border-2 border-dashed rounded-[32px] flex flex-col items-center justify-center gap-3 transition-all w-full ${
                          isKycLocked
                            ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'border-slate-200 hover:border-indigo-200 bg-slate-50/50'
                        }`}
                      >
                        <Users size={28} className="text-indigo-600" />
                        <div className="text-center">
                          <p className="font-black text-slate-900">{formData.kycSelfieUrl ? 'Photo added' : 'Upload selfie'}</p>
                          <p className="text-xs text-slate-400 mt-1">Front-facing photo required</p>
                        </div>
                      </button>
                      <input
                        ref={kycSelfieUploadRef}
                        type="file"
                        accept=".png,.jpg,.jpeg,image/*"
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (!file) return;
                          const previewUrl = URL.createObjectURL(file);
                          setFormData((prev) => ({ ...prev, kycSelfieUrl: previewUrl }));
                          kycFormik.setFieldValue('selfieFile', file);
                        }}
                        className="hidden"
                      />
                      {kycFormik.touched.selfieFile && kycFormik.errors.selfieFile && (
                        <p className="text-xs text-red-600 font-semibold">{kycFormik.errors.selfieFile}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        disabled={isKycLocked}
                        className={`px-6 py-3 rounded-2xl text-sm font-black transition-all ${
                          isKycLocked
                            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                        }`}
                      >
                        {isKycRejected ? 'Re-submit KYC' : 'Submit KYC'}
                      </button>
                      {kycMessage && (
                        <p
                          className={`text-sm font-semibold ${
                            kycMessageType === 'success' ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {kycMessage}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Document Preview
                    </label>
                    <div className="aspect-[4/3] bg-slate-50 rounded-[48px] border border-slate-100 flex items-center justify-center overflow-hidden relative group">
                      {formData.kycDocumentUrl ? (
                        formData.kycDocumentName?.toLowerCase().endsWith('.pdf') ? (
                          <div className="text-center p-8">
                            <FileText size={48} className="mx-auto text-slate-300 mb-4" />
                            <p className="text-sm font-bold text-slate-500">{formData.kycDocumentName}</p>
                          </div>
                        ) : (
                          <img
                            src={formData.kycDocumentUrl}
                            className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700"
                            alt="KYC Document"
                          />
                        )
                      ) : (
                        <div className="text-center p-8">
                          <Users size={48} className="mx-auto text-slate-200 mb-4" />
                          <p className="text-sm font-bold text-slate-300">No document uploaded yet</p>
                        </div>
                      )}
                      {formData.kycStatus === 'VERIFIED' && (
                        <div className="absolute top-6 right-6 p-3 bg-emerald-500 text-white rounded-2xl shadow-xl">
                          <Check size={24} strokeWidth={4} />
                        </div>
                      )}
                    </div>

                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Selfie Preview
                    </label>
                    <div className="aspect-[4/3] bg-slate-50 rounded-[48px] border border-slate-100 flex items-center justify-center overflow-hidden">
                      {formData.kycSelfieUrl ? (
                        <img
                          src={formData.kycSelfieUrl}
                          className="w-full h-full object-cover"
                          alt="KYC Selfie"
                        />
                      ) : (
                        <div className="text-center p-8">
                          <Users size={48} className="mx-auto text-slate-200 mb-4" />
                          <p className="text-sm font-bold text-slate-300">No photo uploaded yet</p>
                        </div>
                      )}
                    </div>
                  </div>
                </form>

                <div className="mt-12 p-8 bg-indigo-50 rounded-[32px] border border-indigo-100 flex items-center gap-6">
                  <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shrink-0">
                    <ShieldCheck size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-indigo-900">Your data is bank-grade encrypted</h4>
                    <p className="text-sm text-indigo-700">
                      We never share your raw documents with third parties without explicit consent.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
            </AnimatePresence>

            <div className="flex items-center justify-between gap-4 mt-6">
              <p className="text-sm text-slate-500">{saveMessage}</p>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className={`px-10 py-4 rounded-3xl font-black text-lg transition-all shadow-2xl shadow-indigo-200 ${
                  saving ? 'bg-slate-300 text-white cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showPasswordModal && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl border border-slate-100"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.98 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Security</p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-2">Change password</h3>
                    <p className="text-sm text-slate-500 mt-1">Use a strong password you do not reuse.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPasswordModal(false);
                      setPasswordFeedback(null);
                      passwordFormik.resetForm();
                    }}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-white"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={passwordFormik.handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Current Password
                    </label>
                    <input
                      name="currentPassword"
                      type="password"
                      value={passwordFormik.values.currentPassword}
                      onChange={passwordFormik.handleChange}
                      onBlur={passwordFormik.handleBlur}
                      className="mt-2 w-full rounded-2xl bg-slate-50 border border-transparent px-4 py-3 font-semibold text-slate-700 focus:bg-white focus:border-indigo-500 outline-none"
                    />
                    {passwordFormik.touched.currentPassword && passwordFormik.errors.currentPassword && (
                      <p className="text-xs text-red-600 mt-2 font-semibold">{passwordFormik.errors.currentPassword}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      New Password
                    </label>
                    <input
                      name="newPassword"
                      type="password"
                      value={passwordFormik.values.newPassword}
                      onChange={passwordFormik.handleChange}
                      onBlur={passwordFormik.handleBlur}
                      className="mt-2 w-full rounded-2xl bg-slate-50 border border-transparent px-4 py-3 font-semibold text-slate-700 focus:bg-white focus:border-indigo-500 outline-none"
                    />
                    {passwordFormik.touched.newPassword && passwordFormik.errors.newPassword && (
                      <p className="text-xs text-red-600 mt-2 font-semibold">{passwordFormik.errors.newPassword}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Confirm New Password
                    </label>
                    <input
                      name="confirmPassword"
                      type="password"
                      value={passwordFormik.values.confirmPassword}
                      onChange={passwordFormik.handleChange}
                      onBlur={passwordFormik.handleBlur}
                      className="mt-2 w-full rounded-2xl bg-slate-50 border border-transparent px-4 py-3 font-semibold text-slate-700 focus:bg-white focus:border-indigo-500 outline-none"
                    />
                    {passwordFormik.touched.confirmPassword && passwordFormik.errors.confirmPassword && (
                      <p className="text-xs text-red-600 mt-2 font-semibold">{passwordFormik.errors.confirmPassword}</p>
                    )}
                  </div>

                  {passwordFeedback && (
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                        passwordFeedback.type === 'success'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {passwordFeedback.text}
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setShowPasswordModal(false);
                        setPasswordFeedback(null);
                        passwordFormik.resetForm();
                      }}
                      className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                      Update Password
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
};

export default ProfilePage;
