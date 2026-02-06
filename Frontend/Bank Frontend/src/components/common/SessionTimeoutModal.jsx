/**
 * Session Timeout Warning Modal Component
 * Shows countdown and allows user to extend session
 */

import { useState, useEffect } from 'react';

const SessionTimeoutModal = ({ isOpen, onExtend, onLogout, remainingSeconds }) => {
  const [countdown, setCountdown] = useState(remainingSeconds);

  useEffect(() => {
    setCountdown(remainingSeconds);
  }, [remainingSeconds]);

  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onLogout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, onLogout]);

  if (!isOpen) return null;

  const minutes = Math.floor(countdown / 60);
  const seconds = countdown % 60;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 animate-fadeIn">
        {/* Header */}
        <div className="bg-yellow-500 px-6 py-4 rounded-t-lg">
          <div className="flex items-center">
            <svg className="w-8 h-8 text-white mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <h2 className="text-xl font-bold text-white">Session Timeout Warning</h2>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <p className="text-gray-700 mb-4">
            Your session is about to expire due to inactivity. You will be automatically logged out in:
          </p>

          {/* Countdown Display */}
          <div className="bg-gray-100 rounded-lg p-6 mb-6 text-center">
            <div className="text-5xl font-bold text-red-600 mb-2">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
            <div className="text-sm text-gray-600">minutes remaining</div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-gradient-to-r from-yellow-500 to-red-500 transition-all duration-1000"
              style={{ width: `${(countdown / remainingSeconds) * 100}%` }}
            />
          </div>

          <p className="text-sm text-gray-600 mb-6">
            Click <span className="font-semibold">"Stay Logged In"</span> to continue your session, or{' '}
            <span className="font-semibold">"Logout"</span> to end your session now.
          </p>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onExtend}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all active:scale-95"
            >
              Stay Logged In
            </button>
            <button
              onClick={onLogout}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-all active:scale-95"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="bg-gray-50 px-6 py-3 rounded-b-lg border-t border-gray-200">
          <p className="text-xs text-gray-600 text-center">
            For security reasons, sessions are limited to prevent unauthorized access.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SessionTimeoutModal;
