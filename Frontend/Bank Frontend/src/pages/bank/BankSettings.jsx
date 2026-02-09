import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, Save, Shield, User, Mail, CreditCard, Lock, CheckCircle, AlertCircle } from 'lucide-react';
import BankAppShell from '../../components/layout/BankAppShell';
import BankTopbar from '../../components/layout/BankTopbar';

const BankSettings = () => {
  const { bankData } = useAuth();
  const [supportEmail, setSupportEmail] = useState(bankData?.supportEmail || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [passwordErrors, setPasswordErrors] = useState({});

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setMessage({ type: 'success', text: 'Settings updated successfully' });
      setIsLoading(false);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }, 1000);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setPasswordErrors({});
    setMessage({ type: '', text: '' });
    
    const errors = {};
    
    // Validate Current Password
    if (!currentPassword) {
      errors.current = "Current password is required";
    } else if (bankData?.password && currentPassword !== bankData.password) {
      errors.current = "Current password is incorrect";
    }

    // Validate New Password
    if (!newPassword) {
      errors.new = "New password is required";
    } else if (currentPassword && newPassword === currentPassword) {
      errors.new = "New password cannot be the same as the current password";
    }

    // Validate Confirm Password
    if (newPassword !== confirmNewPassword) {
      errors.confirm = "Passwords do not match";
    }

    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setMessage({ type: 'success', text: 'Password successfully changed' });
      setNewPassword('');
      setCurrentPassword('');
      setConfirmNewPassword('');
      setIsLoading(false);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }, 1000);
  };

  // Construct bank object for Topbar
  const bank = {
    name: bankData?.bankName || 'Bank Name',
    // ... add other fields if Topbar needs them
  };

  return (
    <BankAppShell>
        <BankTopbar bank={bank} />
        
        <div className="mt-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-600">Manage your organization's profile and security.</p>
            </div>

            {message.text && (
              <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 shadow-sm ${
                message.type === 'success' 
                  ? 'bg-green-50 text-green-700 border border-green-200' 
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {message.type === 'success' ? (
                  <CheckCircle className="h-5 w-5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                )}
                <span className="font-medium">{message.text}</span>
              </div>
            )}

            <div className="space-y-6 max-w-4xl">
                {/* Organization Details Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
                        <User className="h-5 w-5 text-gray-500" />
                        <h2 className="font-semibold text-gray-900">Organization Profile</h2>
                    </div>
                    
                    <div className="p-6 grid gap-6 md:grid-cols-2">
                         {/* Bank Name - Read Only */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Bank Name</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Shield className="h-5 w-5 text-gray-400" />
                                </div>
                                <input 
                                    type="text" 
                                    value={bankData?.bankName || 'Bank Name'} 
                                    readOnly 
                                    className="block w-full pl-10 px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-500 sm:text-sm cursor-not-allowed font-medium"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">Read-only</span>
                                </div>
                            </div>
                        </div>

                         {/* Bank ID - Read Only */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Bank ID</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <CreditCard className="h-5 w-5 text-gray-400" />
                                </div>
                                <input 
                                    type="text" 
                                    value={bankData?.id || 'BANK-ID-000'} 
                                    readOnly 
                                    className="block w-full pl-10 px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-500 sm:text-sm cursor-not-allowed font-medium"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">Read-only</span>
                                </div>
                            </div>
                        </div>

                        {/* Registered Email - Read Only */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Registered Email</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input 
                                    type="text" 
                                    value={bankData?.email || 'email@bank.com'} 
                                    readOnly 
                                    className="block w-full pl-10 px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-500 sm:text-sm cursor-not-allowed font-medium"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">Read-only</span>
                                </div>
                            </div>
                        </div>

                        {/* Support Email - Editable */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Official Contact / Support Email</label>
                             <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input 
                                    type="email" 
                                    value={supportEmail}
                                    onChange={(e) => setSupportEmail(e.target.value)}
                                    placeholder="support@bank.com"
                                    className="block w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
                        <button 
                            onClick={handleUpdateProfile}
                            disabled={isLoading}
                            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium text-sm shadow-sm transition-colors"
                        >
                            <Save className="h-4 w-4" />
                            Save Changes
                        </button>
                    </div>
                </div>

                {/* Password Change Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                     <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
                        <Lock className="h-5 w-5 text-gray-500" />
                        <h2 className="font-semibold text-gray-900">Security</h2>
                    </div>
                    <div className="p-6">
                        <div className="max-w-md space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Current Password</label>
                                <input 
                                    type="password" 
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    className={`block w-full px-3 py-2 border rounded-lg text-gray-900 focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                                        passwordErrors.current ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                />
                                {passwordErrors.current && (
                                    <p className="text-sm text-red-600 mt-1">{passwordErrors.current}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">New Password</label>
                                <div className="relative">
                                    <input 
                                        type={showPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className={`block w-full px-3 py-2 border rounded-lg text-gray-900 focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                                            passwordErrors.new ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    />
                                     <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                                {passwordErrors.new && (
                                    <p className="text-sm text-red-600 mt-1">{passwordErrors.new}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Confirm New Password</label>
                                <div className="relative">
                                    <input 
                                        type={showPassword ? "text" : "password"}
                                        value={confirmNewPassword}
                                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                                        className={`block w-full px-3 py-2 border rounded-lg text-gray-900 focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                                            passwordErrors.confirm ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    />
                                </div>
                                {passwordErrors.confirm && (
                                    <p className="text-sm text-red-600 mt-1">{passwordErrors.confirm}</p>
                                )}
                            </div>
                            <button 
                                onClick={handleChangePassword}
                                disabled={isLoading}
                                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Update Password
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </BankAppShell>
  );
};

export default BankSettings;
