/**
 * CategoryCard - Display service category with count and status
 */

import { ArrowRight, TrendingUp, Pause } from 'lucide-react';
import { useServices } from '../../context/ServicesContext';

const CategoryCard = ({ category, services, onClick }) => {
  const { categories } = useServices();
  const categoryConfig = categories[category];
  
  // Calculate category statistics
  const totalServices = services.length;
  const liveServices = services.filter(s => s.status === 'LIVE').length;
  const pausedServices = services.filter(s => s.status === 'PAUSED').length;
  const totalAdoption = services.reduce((sum, s) => sum + s.adoptionUsers, 0);

  return (
    <div
      onClick={() => onClick(category)}
      className="group bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all cursor-pointer relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className={`absolute top-0 right-0 w-32 h-32 ${categoryConfig.color.replace('text-', 'bg-').replace('border-', 'bg-')}/5 rounded-full blur-3xl`} />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`h-14 w-14 rounded-2xl ${categoryConfig.color.replace('text-', 'bg-').replace('border-', 'bg-')}/10 flex items-center justify-center`}>
            <span className={`text-3xl ${categoryConfig.color}`}>
              {categoryConfig.icon}
            </span>
          </div>
          <ArrowRight 
            size={20} 
            className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" 
          />
        </div>

        {/* Category Name */}
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {categoryConfig.label}
        </h3>

        {/* Service Count */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-3xl font-bold text-slate-900">{totalServices}</span>
          <span className="text-sm text-slate-500 font-medium">
            {totalServices === 1 ? 'service' : 'services'}
          </span>
        </div>

        {/* Status Indicators */}
        <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-semibold text-slate-600">Live</span>
            </div>
            <span className="text-sm font-bold text-green-600">{liveServices}</span>
          </div>
          
          {pausedServices > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-slate-400" />
                <span className="text-xs font-semibold text-slate-600">Paused</span>
              </div>
              <span className="text-sm font-bold text-slate-600">{pausedServices}</span>
            </div>
          )}
        </div>

        {/* Adoption Summary */}
        {totalAdoption > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">Total Users</span>
              <span className="text-sm font-bold text-indigo-600">
                {totalAdoption.toLocaleString()}
              </span>
            </div>
          </div>
        )}

        {/* Hover Indicator */}
        <div className="mt-4 pt-4 border-t border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="text-center text-xs font-semibold text-indigo-600">
            View all services →
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
