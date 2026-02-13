import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

/**
 * StatCard Component
 * Displays a key metric with optional trend indicator
 * 
 * @component
 * @example
 * <StatCard
 *   title="Onboarded Banks"
 *   value="18"
 *   color="bg-slate-900"
 *   icon="🏦"
 *   trend={{ value: 8, isPositive: true }}
 * />
 */
const StatCard = ({ 
  title, 
  value, 
  color = 'bg-slate-900', 
  icon,
  trend,
  className = ''
}) => {
  return (
    <div className={`bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 hover:shadow-md transition-shadow ${className}`}>
      <div className="flex items-start justify-between mb-6">
        <div className={`w-14 h-14 ${color} rounded-[20px] flex items-center justify-center text-2xl shadow-lg`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-[12px] ${trend.isPositive ? 'bg-emerald-50' : 'bg-red-50'}`}>
            {trend.isPositive ? (
              <TrendingUp size={16} className="text-emerald-600" />
            ) : (
              <TrendingDown size={16} className="text-red-600" />
            )}
            <span className={`text-sm font-bold ${trend.isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
              {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
            </span>
          </div>
        )}
      </div>
      
      <h3 className="text-slate-500 font-semibold text-sm mb-2">{title}</h3>
      <p className="text-4xl font-black text-slate-900">{value}</p>
    </div>
  );
};

export default StatCard;
