import React from 'react';

/**
 * EmptyState Component
 * Displays an empty state message with optional action
 * 
 * @component
 * @example
 * <EmptyState
 *   icon="📭"
 *   title="No Data Found"
 *   description="There's no data to display"
 * />
 */
const EmptyState = ({ icon = '📭', title, description, action = null }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 gap-4">
      <div className="text-6xl">{icon}</div>
      <div className="text-center">
        <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-500 font-medium">{description}</p>
      </div>
      {action && (
        <div className="mt-4">
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
