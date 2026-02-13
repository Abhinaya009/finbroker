import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import BankAppShell from '../../components/layout/BankAppShell';
import { getBankProfile, changeBankPassword } from '../../services/api';
import {
  Building2, Mail, LogOut, Lock, Eye, EyeOff, RefreshCw,
  CheckCircle, AlertCircle, Calendar, ShieldCheck, FileText,
} from 'lucide-react';

const BankSettings = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Profile state
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [showLicense, setShowLicense] = useState(false);

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [pwdLoading, setPwdLoading] = useState(false);
  const [pwdMessage, setPwdMessage] = useState(null);

  // Load profile
  useEffect(() => {
    setProfileLoading(true);
    getBankProfile()
      .then(setProfile)
      .catch(() => setProfile(null))
      .finally(() => setProfileLoading(false));
  }, []);

  const maskLicense = (license) => {
    if (!license) return '--';
    if (license.length <= 4) return '*'.repeat(license.length);
    return '*'.repeat(license.length - 4) + license.slice(-4);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwdMessage(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPwdMessage({ type: 'error', text: 'All fields are required' });
      return;
    }
    if (newPassword.length < 6) {
      setPwdMessage({ type: 'error', text: 'New password must be at least 6 characters' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwdMessage({ type: 'error', text: 'New passwords do not match' });
      return;
    }
    if (currentPassword === newPassword) {
      setPwdMessage({ type: 'error', text: 'New password must be different from current' });
      return;
    }

    setPwdLoading(true);
    try {
      await changeBankPassword(currentPassword, newPassword);
      setPwdMessage({ type: 'success', text: 'Password changed successfully!' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPwdMessage(null), 5000);
    } catch (err) {
      setPwdMessage({ type: 'error', text: err.message || 'Failed to change password' });
    } finally {
      setPwdLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  return (
    <BankAppShell>
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Bank Settings</h1>
          <p className="text-slate-500 mt-1">View profile and manage security</p>
        </div>

        {/* ===== PROFILE CARD ===== */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 size={20} /> Bank Profile
          </h2>

          {profileLoading ? (
            <div className="flex justify-center py-8"><RefreshCw size={32} className="text-indigo-500 animate-spin" /></div>
          ) : !profile ? (
            <div className="text-center py-8">
              <AlertCircle size={32} className="text-amber-500 mx-auto mb-2" />
              <p className="text-slate-500 text-sm">Could not load profile. Showing info from session.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Bank Name</label>
                  <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">{user?.bankName || '--'}</div>
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Email</label>
                  <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">{user?.email || '--'}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-1 flex items-center gap-1">
                  <Building2 size={14} /> Bank Name
                </label>
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                  {profile.name}
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-1 flex items-center gap-1">
                  <Mail size={14} /> Contact Email
                </label>
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                  {profile.contactEmail}
                </div>
              </div>

              {/* License Number -- masked like password */}
              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-1 flex items-center gap-1">
                  <FileText size={14} /> License Number
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono text-sm">
                    {showLicense ? profile.licenseNumber : maskLicense(profile.licenseNumber)}
                  </div>
                  <button
                    onClick={() => setShowLicense(!showLicense)}
                    className="p-3 bg-slate-100 hover:bg-slate-200 rounded-xl transition"
                    title={showLicense ? 'Hide' : 'Show'}
                  >
                    {showLicense ? <EyeOff size={18} className="text-slate-600" /> : <Eye size={18} className="text-slate-600" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-1 flex items-center gap-1">
                  <ShieldCheck size={14} /> Status
                </label>
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    profile.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                    profile.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {profile.status}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-1 flex items-center gap-1">
                  <Calendar size={14} /> Registered On
                </label>
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                  {new Date(profile.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ===== CHANGE PASSWORD ===== */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Lock size={20} /> Change Password
          </h2>

          {pwdMessage && (
            <div className={`flex items-center gap-2 p-4 rounded-xl text-sm font-semibold ${
              pwdMessage.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}>
              {pwdMessage.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
              {pwdMessage.text}
            </div>
          )}

          <form onSubmit={handleChangePassword} className="space-y-5">
            {/* Current Password */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Current Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showCurrentPwd ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full pl-12 pr-12 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  disabled={pwdLoading}
                />
                <button type="button" onClick={() => setShowCurrentPwd(!showCurrentPwd)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showCurrentPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">New Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showNewPwd ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full pl-12 pr-12 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  disabled={pwdLoading}
                />
                <button type="button" onClick={() => setShowNewPwd(!showNewPwd)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showNewPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Confirm New Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showNewPwd ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  disabled={pwdLoading}
                />
              </div>
            </div>

            <button type="submit" disabled={pwdLoading}
              className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 flex items-center justify-center gap-2">
              {pwdLoading ? <><RefreshCw size={16} className="animate-spin" /> Updating...</> : 'Update Password'}
            </button>
          </form>
        </div>

        {/* ===== LOGOUT ===== */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Session</h2>
          <p className="text-slate-600 text-sm mb-6">Sign out from your bank account.</p>
          <button onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition">
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </div>
    </BankAppShell>
  );
};

export default BankSettings;
