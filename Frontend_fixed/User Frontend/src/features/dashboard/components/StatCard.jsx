/**
 * StatCard Component
 * Displays key metrics with icons, trends, and interactive features
 * Used in dashboards for KPI visualization
 */

import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({
  title,
  value,
  icon,
  trend,
  color = 'bg-blue-600',
  onClick,
  loading = false,
  suffix = '',
  prefix = '',
  description = '',
}) => {
  const handleClick = () => {
    if (onClick && !loading) {
      onClick();
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`bg-white rounded-2xl p-6 shadow-sm border border-slate-100 transition-all duration-300 ${
        onClick ? 'cursor-pointer hover:shadow-md hover:scale-[1.02]' : ''
      } ${loading ? 'opacity-50' : ''}`}
    >
      {/* Header with Icon and Title */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-slate-600 text-sm font-medium">{title}</p>
        </div>
        {icon && (
          <div className={`${color} p-3 rounded-xl text-white flex-shrink-0`}>{icon}</div>
        )}
      </div>

      {/* Value Display */}
      <div className="mb-4">
        {loading ? (
          <div className="h-10 bg-slate-200 rounded w-32 animate-pulse" />
        ) : (
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">
              {prefix}
              {typeof value === 'number' && !Number.isInteger(value)
                ? value.toFixed(2)
                : value}
              {suffix}
            </span>
          </div>
        )}
      </div>

      {/* Trend Indicator */}
      {trend && !loading && (
        <div className="flex items-center gap-2 mb-2">
          {trend.isPositive ? (
            <>
              <TrendingUp size={16} className="text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-600">
                +{trend.value}% vs last month
              </span>
            </>
          ) : (
            <>
              <TrendingDown size={16} className="text-red-600" />
              <span className="text-sm font-semibold text-red-600">
                {trend.value}% vs last month
              </span>
            </>
          )}
        </div>
      )}

      {/* Description */}
      {description && !loading && (
        <p className="text-xs text-slate-500">{description}</p>
      )}
    </div>
  );
};

export default StatCard;
