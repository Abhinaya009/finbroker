/**
 * KPICard - Reusable component for displaying KPI metrics
 * Shows metric value, label, trend, and optional icon
 */

import { TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import { formatCurrency, formatNumber } from '../../data/analyticsData';

const KPICard = ({
  title,
  value,
  format = 'number', // 'number', 'currency', 'percentage'
  trend = null, // positive or negative number
  trendLabel = '',
  icon: Icon = null,
  iconBgColor = 'bg-blue-100',
  iconColor = 'text-blue-600',
  description = '',
  onClick = null,
}) => {
  const isTrendPositive = trend && trend > 0;
  const isTrendNegative = trend && trend < 0;

  const formatValue = () => {
    if (format === 'currency') return formatCurrency(value);
    if (format === 'percentage') return `${value.toFixed(1)}%`;
    return formatNumber(value);
  };

  return (
    <div
      className={`bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all ${
        onClick ? 'cursor-pointer hover:border-slate-300' : ''
      }`}
      onClick={onClick}
    >
      {/* Header with Icon */}
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wider">
          {title}
        </h3>
        {Icon && (
          <div className={`h-10 w-10 rounded-xl ${iconBgColor} flex items-center justify-center`}>
            <Icon size={20} className={iconColor} />
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mb-2">
        <p className="text-4xl font-bold text-slate-900">{formatValue()}</p>
      </div>

      {/* Trend & Description */}
      <div className="flex items-center justify-between">
        <div className="flex-1">
          {description && <p className="text-xs text-slate-500 mb-2">{description}</p>}
          {trend !== null && (
            <div className={`flex items-center gap-1 ${isTrendPositive ? 'text-green-600' : isTrendNegative ? 'text-red-600' : 'text-slate-500'}`}>
              {isTrendPositive && <TrendingUp size={14} />}
              {isTrendNegative && <TrendingDown size={14} />}
              <span className="text-xs font-semibold">
                {Math.abs(trend)}% {trendLabel}
              </span>
            </div>
          )}
        </div>
        {onClick && (
          <ArrowRight size={16} className="text-slate-400 ml-2" />
        )}
      </div>
    </div>
  );
};

export default KPICard;
