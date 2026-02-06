import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ActivityCard } from '../common';
import SectionCard from '../common/SectionCard';

/**
 * RecentActivitiesCard Component
 * Displays recent activities and events across the platform
 */
const RecentActivitiesCard = ({ activities = [], onViewAll }) => {
  return (
    <SectionCard
      title="Recent Partner Events"
      headerAction={
        <button 
          onClick={onViewAll}
          className="text-indigo-600 hover:text-indigo-700 font-bold text-sm transition-colors"
        >
          Monitor All
        </button>
      }
    >
      <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto">
        {activities.length > 0 ? (
          activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              bank={activity.bank}
              action={activity.action}
              time={activity.time}
              color={activity.color}
            />
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-slate-500 font-medium">No recent activities</p>
          </div>
        )}
      </div>
      
      <button 
        onClick={onViewAll}
        className="w-full py-3.5 bg-slate-900 text-white rounded-[20px] font-black text-base hover:bg-indigo-600 transition-all shadow-lg flex items-center justify-center gap-2 group"
      >
        Go to Partner Registry <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </SectionCard>
  );
};

export default RecentActivitiesCard;
