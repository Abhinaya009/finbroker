/**
 * DateRangeSelector - Component for selecting analytics time period
 */

import { Calendar, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const DateRangeSelector = ({ selectedRange, onRangeChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const timeRanges = [
    { id: '7d', label: 'Last 7 Days', days: 7 },
    { id: '30d', label: 'Last 30 Days', days: 30 },
    { id: '90d', label: 'Last 90 Days', days: 90 },
    { id: '6m', label: 'Last 6 Months', days: 180 },
    { id: '12m', label: 'Last 12 Months', days: 365 },
    { id: 'ytd', label: 'Year to Date', days: 'ytd' },
    { id: 'custom', label: 'Custom Range', days: 'custom' },
  ];

  const currentRange = timeRanges.find((r) => r.id === selectedRange);

  const handleRangeSelect = (rangeId) => {
    onRangeChange(rangeId);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
      >
        <Calendar size={16} />
        {currentRange?.label}
        <ChevronDown
          size={16}
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg z-20">
          <div className="p-2 space-y-1">
            {timeRanges.map((range) => (
              <button
                key={range.id}
                onClick={() => handleRangeSelect(range.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedRange === range.id
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangeSelector;
