import React from 'react';

/**
 * SectionCard Component
 * Container for sections with title and optional icon
 * 
 * @component
 * @example
 * <SectionCard
 *   title="Ecosystem Mix"
 *   icon={<ChartIcon />}
 *   headerAction={<button>View More</button>}
 * >
 *   <div>Content</div>
 * </SectionCard>
 */
const SectionCard = ({ 
  title, 
  icon = null, 
  children, 
  headerAction = null,
  className = '',
  noPadding = false
}) => {
  return (
    <div className={`bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden ${className}`}>
      <div className={`flex items-center justify-between ${!noPadding ? 'p-8 md:p-10' : ''} border-b border-slate-100`}>
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h2>
          {icon && (
            <div className="p-3 bg-slate-50 text-slate-400 rounded-[18px] hidden sm:flex">
              {icon}
            </div>
          )}
        </div>
        {headerAction && (
          <div className="flex-shrink-0">
            {headerAction}
          </div>
        )}
      </div>
      <div className={!noPadding ? 'p-8 md:p-10' : ''}>
        {children}
      </div>
    </div>
  );
};

export default SectionCard;
