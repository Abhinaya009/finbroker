import React from 'react';

/**
 * PageHeader Component
 * Displays page title, description, and action buttons
 * 
 * @component
 * @example
 * <PageHeader
 *   title="Global Controller"
 *   description="Aggregated platform oversight"
 *   actions={<button>Action</button>}
 * />
 */
const PageHeader = ({ title, description, actions = null }) => {
  return (
    <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">{title}</h1>
        {description && (
          <p className="text-slate-500 mt-2 font-medium text-base">{description}</p>
        )}
      </div>
      {actions && (
        <div className="flex gap-3">
          {actions}
        </div>
      )}
    </header>
  );
};

export default PageHeader;
