import React from 'react';

/**
 * ActivityCard Component
 * Displays a single activity/event with timestamp and bank info
 * 
 * @component
 * @example
 * <ActivityCard
 *   bank="State Bank of India"
 *   action="Published 2 New Loan Services"
 *   time="2 mins ago"
 *   color="bg-indigo-50"
 * />
 */
const ActivityCard = ({ bank, action, time, color = 'bg-slate-50' }) => {
  const getBankInitial = (bankName) => bankName.charAt(0).toUpperCase();

  return (
    <div className="flex gap-6 p-6 hover:bg-slate-50 rounded-[28px] transition-all cursor-pointer border border-transparent hover:border-slate-100 group">
      <div className={`w-14 h-14 ${color} rounded-[18px] flex items-center justify-center text-slate-600 font-black text-xl shadow-sm group-hover:scale-105 transition-transform flex-shrink-0`}>
        {getBankInitial(bank)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2 mb-1">
          <p className="font-black text-slate-900 text-base leading-tight truncate">{bank}</p>
          <p className="text-xs text-slate-400 uppercase font-black tracking-widest whitespace-nowrap">{time}</p>
        </div>
        <p className="text-slate-500 font-medium text-sm">{action}</p>
      </div>
    </div>
  );
};

export default ActivityCard;
