import React from 'react';

/**
 * LoadingSpinner Component
 * Displays a loading spinner with optional message
 * 
 * @component
 * @example
 * <LoadingSpinner message="Loading dashboard..." />
 */
const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 gap-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full animate-spin"></div>
        <div className="absolute inset-1 bg-white rounded-full"></div>
      </div>
      <p className="text-slate-600 font-semibold">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
