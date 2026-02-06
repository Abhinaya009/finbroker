import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AccountSuspended = () => {
  const navigate = useNavigate();
  const { logout, bankData } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 to-orange-600 px-6 py-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4">
              <svg className="w-10 h-10 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M13.477 14.89A6 6 0 110 8a5.972 5.972 0 01.75-2.906A6 6 0 1113.477 14.89zM9 11a1 1 0 11-2 0 1 1 0 012 0zm-1-4a1 1 0 00-1 1v2a1 1 0 102 0V8a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white">Account Suspended</h1>
            <p className="text-red-100 text-sm mt-2">Unable to access your account</p>
          </div>

          {/* Content */}
          <div className="px-6 py-8">
            <div className="space-y-6">
              {/* Message */}
              <div className="text-center">
                <p className="text-gray-700 mb-4">
                  Your FinBroker account has been suspended.
                </p>
                <p className="text-gray-600 text-sm">
                  This may be due to suspicious activity, compliance violations, or repeated policy violations.
                </p>
              </div>

              {/* Info Box */}
              <div className="bg-orange-50 border-l-4 border-orange-500 p-4">
                <p className="text-orange-700 text-sm">
                  <span className="font-semibold">What now?</span> Contact our support team to appeal this decision or understand the reason for suspension.
                </p>
              </div>

              {/* Contact Info */}
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-600 mb-2">Contact Support</p>
                <a
                  href="mailto:support@finbroker.com"
                  className="text-blue-600 font-semibold hover:text-blue-700 text-lg"
                >
                  support@finbroker.com
                </a>
                <p className="text-sm text-gray-600 mt-2">
                  Available Mon-Fri, 9 AM - 6 PM IST
                </p>
              </div>

              {/* Bank Name if available */}
              {bankData && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-gray-600">Registered Bank:</p>
                  <p className="font-semibold text-gray-900">{bankData.bankName}</p>
                  <p className="text-sm text-gray-600 mt-1">{bankData.email}</p>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex gap-3">
            <button
              onClick={handleLogout}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Sign Out
            </button>
            <a
              href="/"
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
            >
              Home
            </a>
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Having trouble? Check our <a href="#" className="text-blue-600 hover:underline">help center</a></p>
        </div>
      </div>
    </div>
  );
};

export default AccountSuspended;
