/**
 * Profile Page -- Real API Integration
 * 4 tabs: Personal, Financial, KYC, Security
 */

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import {
  User, Mail, Phone, IndianRupee, ShieldCheck, FileText, Check, RefreshCw,
  Lock, Eye, EyeOff, AlertCircle, CheckCircle, CreditCard,
} from 'lucide-react';
import {
  getFinancialProfile, createFinancialProfile, updateFinancialProfile,
  getKycStatus, submitKyc, changeUserPassword,
} from '../../../services/api';

const TAB_OPTIONS = ['PERSONAL', 'FINANCIAL', 'KYC', 'SECURITY'];

// PAN format: 5 letters, 4 digits, 1 letter (e.g., ABCDE1234F)
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

const ProfilePage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('PERSONAL');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  // Financial state
  const [financial, setFinancial] = useState(null);
  const [financialExists, setFinancialExists] = useState(false);
  const [annualIncome, setAnnualIncome] = useState('');
  const [occupation, setOccupation] = useState('');

  // KYC state
  const [kyc, setKyc] = useState(null);
  const [panNumber, setPanNumber] = useState('');
  const [panError, setPanError] = useState('');

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [pwdLoading, setPwdLoading] = useState(false);

  const [loading, setLoading] = useState(false);

  // Load financial profile
  useEffect(() => {
    if (activeTab === 'FINANCIAL') {
      setLoading(true);
      getFinancialProfile()
        .then((data) => {
          setFinancial(data);
          setFinancialExists(true);
          setAnnualIncome(String(data.annualIncome || ''));
          setOccupation(data.currentOccupation || '');
        })
        .catch(() => { setFinancialExists(false); setFinancial(null); })
        .finally(() => setLoading(false));
    }
  }, [activeTab]);

  // Load KYC status
  useEffect(() => {
    if (activeTab === 'KYC') {
      setLoading(true);
      getKycStatus()
        .then((data) => setKyc(data))
        .catch(() => setKyc(null))
        .finally(() => setLoading(false));
    }
  }, [activeTab]);

  const showMsg = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 5000);
  };

  // Save financial
  const handleSaveFinancial = async () => {
    setSaving(true);
    try {
      const data = { annualIncome: Number(annualIncome), currentOccupation: occupation };
      if (financialExists) {
        await updateFinancialProfile(data);
        showMsg('Financial profile updated');
      } else {
        await createFinancialProfile(data);
        setFinancialExists(true);
        showMsg('Financial profile created');
      }
    } catch (err) {
      showMsg(err.message || 'Failed to save', 'error');
    } finally {
      setSaving(false);
    }
  };

  // PAN validation
  const validatePan = (value) => {
    const upper = value.toUpperCase();
    setPanNumber(upper);
    if (!upper) {
      setPanError('');
    } else if (upper.length !== 10) {
      setPanError('PAN must be exactly 10 characters');
    } else if (!PAN_REGEX.test(upper)) {
      setPanError('Invalid PAN format. Expected: ABCDE1234F');
    } else {
      setPanError('');
    }
  };

  // Submit KYC (PAN only)
  const handleSubmitKyc = async () => {
    if (!panNumber.trim()) {
      showMsg('PAN card number is required', 'error');
      return;
    }
    if (!PAN_REGEX.test(panNumber)) {
      showMsg('Invalid PAN format. Expected: ABCDE1234F', 'error');
      return;
    }
    setSaving(true);
    try {
      await submitKyc({ documentType: 'PAN', documentNumber: panNumber });
      showMsg('KYC submitted successfully. Awaiting admin approval.');
      const data = await getKycStatus();
      setKyc(data);
    } catch (err) {
      showMsg(err.message || 'Failed to submit KYC', 'error');
    } finally {
      setSaving(false);
    }
  };

  // Change password
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      showMsg('All password fields are required', 'error');
      return;
    }
    if (newPassword.length < 6) {
      showMsg('New password must be at least 6 characters', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showMsg('New passwords do not match', 'error');
      return;
    }
    if (currentPassword === newPassword) {
      showMsg('New password must be different from current', 'error');
      return;
    }

    setPwdLoading(true);
    try {
      await changeUserPassword(currentPassword, newPassword);
      showMsg('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      showMsg(err.message || 'Failed to change password', 'error');
    } finally {
      setPwdLoading(false);
    }
  };

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>

        {/* Message */}
        {message && (
          <div className={`flex items-center gap-2 p-4 rounded-xl text-sm font-semibold ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
            {message.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
            {message.text}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 border-b border-slate-200 pb-1 overflow-x-auto">
          {TAB_OPTIONS.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 text-sm font-bold rounded-t-xl transition-all whitespace-nowrap ${
                activeTab === tab ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* ===== PERSONAL TAB ===== */}
        {activeTab === 'PERSONAL' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2"><User size={20} /> Personal Information</h2>
            <p className="text-sm text-slate-500">Your account details from registration.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-1 flex items-center gap-1"><User size={14} /> Full Name</label>
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">{user.fullName || '--'}</div>
              </div>
              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-1 flex items-center gap-1"><Mail size={14} /> Email</label>
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">{user.email || '--'}</div>
              </div>
              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-1 flex items-center gap-1"><Phone size={14} /> Phone</label>
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">{user.phone || '--'}</div>
              </div>
            </div>
          </div>
        )}

        {/* ===== FINANCIAL TAB ===== */}
        {activeTab === 'FINANCIAL' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2"><IndianRupee size={20} /> Financial Profile</h2>

            {loading ? (
              <div className="flex justify-center py-12"><RefreshCw size={32} className="text-indigo-500 animate-spin" /></div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Annual Income</label>
                    <input type="number" value={annualIncome} onChange={(e) => setAnnualIncome(e.target.value)}
                      placeholder="e.g. 750000"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Current Occupation</label>
                    <input type="text" value={occupation} onChange={(e) => setOccupation(e.target.value)}
                      placeholder="e.g. Software Engineer"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>

                <button onClick={handleSaveFinancial} disabled={saving}
                  className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2">
                  {saving ? <RefreshCw size={16} className="animate-spin" /> : <Check size={16} />}
                  {financialExists ? 'Update' : 'Create'} Financial Profile
                </button>
              </>
            )}
          </div>
        )}

        {/* ===== KYC TAB (PAN Card only) ===== */}
        {activeTab === 'KYC' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2"><ShieldCheck size={20} /> KYC Verification</h2>

            {loading ? (
              <div className="flex justify-center py-12"><RefreshCw size={32} className="text-indigo-500 animate-spin" /></div>
            ) : kyc ? (
              <div className="space-y-4">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${
                  kyc.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                  kyc.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                  'bg-amber-100 text-amber-700'
                }`}>
                  <ShieldCheck size={16} />
                  KYC Status: {kyc.status}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Document Type</label>
                    <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">{kyc.documentType || 'PAN Card'}</div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">PAN Number</label>
                    <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono tracking-wider">{kyc.documentNumber || '--'}</div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Submitted On</label>
                    <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                      {kyc.uploadedAt ? new Date(kyc.uploadedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : '--'}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <p className="text-sm text-slate-600">Submit your PAN card for identity verification. Admin will review and approve your KYC.</p>

                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2 flex items-center gap-1">
                    <CreditCard size={16} /> PAN Card Number
                  </label>
                  <input
                    type="text"
                    value={panNumber}
                    onChange={(e) => validatePan(e.target.value)}
                    maxLength={10}
                    placeholder="e.g. ABCDE1234F"
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 font-mono tracking-wider uppercase ${
                      panError ? 'border-red-300 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-500'
                    }`}
                  />
                  {panError && (
                    <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle size={14} /> {panError}
                    </p>
                  )}
                  {panNumber && !panError && panNumber.length === 10 && (
                    <p className="mt-2 text-sm text-emerald-600 flex items-center gap-1">
                      <CheckCircle size={14} /> Valid PAN format
                    </p>
                  )}
                  <p className="mt-2 text-xs text-slate-400">Format: 5 letters, 4 digits, 1 letter (e.g., ABCDE1234F)</p>
                </div>

                <button onClick={handleSubmitKyc} disabled={saving || !!panError || panNumber.length !== 10}
                  className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2">
                  {saving ? <RefreshCw size={16} className="animate-spin" /> : <FileText size={16} />}
                  Submit PAN for KYC
                </button>
              </div>
            )}
          </div>
        )}

        {/* ===== SECURITY TAB ===== */}
        {activeTab === 'SECURITY' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2"><Lock size={20} /> Change Password</h2>

            <form onSubmit={handleChangePassword} className="space-y-5">
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Current Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type={showCurrentPwd ? 'text' : 'password'} value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Enter current password"
                    className="w-full pl-12 pr-12 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    disabled={pwdLoading} />
                  <button type="button" onClick={() => setShowCurrentPwd(!showCurrentPwd)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showCurrentPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">New Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type={showNewPwd ? 'text' : 'password'} value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)} placeholder="Min 6 characters"
                    className="w-full pl-12 pr-12 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    disabled={pwdLoading} />
                  <button type="button" onClick={() => setShowNewPwd(!showNewPwd)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showNewPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Confirm New Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type={showNewPwd ? 'text' : 'password'} value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter new password"
                    className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    disabled={pwdLoading} />
                </div>
              </div>

              <button type="submit" disabled={pwdLoading}
                className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 flex items-center justify-center gap-2">
                {pwdLoading ? <><RefreshCw size={16} className="animate-spin" /> Updating...</> : 'Update Password'}
              </button>
            </form>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ProfilePage;
