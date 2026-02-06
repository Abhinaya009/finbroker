import React from 'react';
import { Users, Briefcase, AlertCircle, TrendingUp, TrendingDown, ArrowUp, ArrowDown } from 'lucide-react';

const iconMap = {
  Users,
  Briefcase,
  AlertCircle,
  TrendingUp,
};

const DynamicKPICard = ({ 
  label, 
  value, 
  change, 
  icon = 'Users', 
  highlight = false,
  isPercentage = false,
  isLoading = false,
  onClick = null,
  clickable = false
}) => {
  const Icon = iconMap[icon] || Users;
  const isPositive = change > 0;
  const isNegative = change < 0;
  const isNeutral = change === 0;

  // Determine tone for complaints (inverted logic - decrease is positive)
  const isComplaint = label.toLowerCase().includes('complaint');
  const actualPositive = isComplaint ? isNegative : isPositive;
  const actualNegative = isComplaint ? isPositive : isNegative;

  // Color schemes
  const trendColor = actualPositive 
    ? 'text-emerald-600 bg-emerald-50' 
    : actualNegative 
    ? 'text-rose-600 bg-rose-50' 
    : 'text-slate-500 bg-slate-100';

  const iconBgColor = highlight 
    ? 'bg-rose-100' 
    : actualPositive 
    ? 'bg-emerald-100' 
    : actualNegative 
    ? 'bg-orange-100' 
    : 'bg-blue-100';

  const iconColor = highlight 
    ? 'text-rose-600' 
    : actualPositive 
    ? 'text-emerald-600' 
    : actualNegative 
    ? 'text-orange-600' 
    : 'text-blue-600';

  const borderColor = highlight ? 'border-rose-200' : 'border-slate-100';

  // Format value
  const formatValue = (val) => {
    if (isLoading) return '...';
    if (isPercentage) return `${val.toFixed(1)}%`;
    if (typeof val === 'number' && val >= 1000) {
      return val.toLocaleString();
    }
    return val;
  };

  // Format change
  const formatChange = (val) => {
    if (isLoading) return '';
    const sign = val > 0 ? '+' : '';
    return `${sign}${val.toFixed(1)}%`;
  };

  const TrendIcon = actualPositive ? ArrowUp : actualNegative ? ArrowDown : null;

  const CardWrapper = clickable ? 'button' : 'div';
  const clickableStyles = clickable 
    ? 'cursor-pointer hover:scale-105 active:scale-100 hover:shadow-lg transform transition-transform' 
    : '';

  return (
    <CardWrapper
      onClick={clickable && !isLoading ? onClick : undefined}
      disabled={isLoading}
      className={`rounded-3xl bg-white border-2 ${borderColor} p-6 shadow-sm hover:shadow-md transition-all ${highlight ? 'ring-2 ring-rose-200 animate-pulse' : ''} ${clickableStyles} ${clickable ? 'text-left w-full' : ''}`}
    >      <div className="flex items-start justify-between mb-4">
        <p className="text-sm font-semibold text-slate-500">{label}</p>
        <div className={`p-2 rounded-2xl ${iconBgColor}`}>
          <Icon size={20} className={iconColor} />
        </div>
      </div>
      
      <div className="flex items-end justify-between">
        {isLoading ? (
          <div className="h-8 w-24 bg-slate-200 rounded animate-pulse"></div>
        ) : (
          <p className="text-3xl font-bold text-slate-900">{formatValue(value)}</p>
        )}
        
        {!isLoading && !isNeutral && (
          <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${trendColor}`}>
            {TrendIcon && <TrendIcon size={14} />}
            <span className="text-xs font-bold">{formatChange(change)}</span>
          </div>
        )}
        
        {!isLoading && isNeutral && (
          <div className="px-3 py-1 rounded-full bg-slate-100">
            <span className="text-xs font-bold text-slate-500">No change</span>
          </div>
        )}
      </div>

      {highlight && !isLoading && (
        <div className="mt-3 pt-3 border-t border-rose-200">
          <p className="text-xs font-semibold text-rose-600">⚠️ Requires attention</p>
        </div>
      )}
    </CardWrapper>
  );
};

export default DynamicKPICard;
