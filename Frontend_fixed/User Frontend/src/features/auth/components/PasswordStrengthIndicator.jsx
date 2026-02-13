/**
 * Password Strength Indicator
 * Visual feedback for password requirements and strength
 */

import React from 'react';
import { Check, X } from 'lucide-react';
import { calculatePasswordStrength, getPasswordStrengthColor } from '../../../utils/validators';

export default function PasswordStrengthIndicator({ password, showRequirements = true }) {
  const strength = calculatePasswordStrength(password);
  const strengthColor = getPasswordStrengthColor(password);

  const requirements = [
    {
      text: 'At least 8 characters',
      met: password.length >= 8,
    },
    {
      text: 'Contains uppercase letter (A-Z)',
      met: /[A-Z]/.test(password),
    },
    {
      text: 'Contains lowercase letter (a-z)',
      met: /[a-z]/.test(password),
    },
    {
      text: 'Contains number (0-9)',
      met: /\d/.test(password),
    },
    {
      text: 'Contains special character (@, #, $, %, !, &, *)',
      met: /@|#|\$|%|!|&|\*/.test(password),
    },
  ];

  const getStrengthLabel = () => {
    if (strength <= 33) return 'Weak';
    if (strength <= 66) return 'Medium';
    return 'Strong';
  };

  const getStrengthTextColor = () => {
    if (strength <= 33) return 'text-red-600';
    if (strength <= 66) return 'text-yellow-600';
    return 'text-green-600';
  };

  if (!password) return null;

  return (
    <div className="space-y-3">
      {/* Strength Bar */}
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold text-slate-600">Password Strength:</span>
          <span className={`text-xs font-bold ${getStrengthTextColor()}`}>
            {getStrengthLabel()}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full ${strengthColor} transition-all duration-300`}
            style={{ width: `${strength}%` }}
          />
        </div>
      </div>

      {/* Requirements Checklist */}
      {showRequirements && (
        <div className="space-y-2 pt-2">
          <p className="text-xs font-semibold text-slate-600">Requirements:</p>
          <div className="grid grid-cols-1 gap-2">
            {requirements.map((req, idx) => (
              <div key={idx} className="flex items-center gap-2">
                {req.met ? (
                  <Check size={16} className="text-green-600 flex-shrink-0" />
                ) : (
                  <X size={16} className="text-slate-300 flex-shrink-0" />
                )}
                <span
                  className={`text-xs ${
                    req.met ? 'text-slate-700 font-medium' : 'text-slate-500'
                  }`}
                >
                  {req.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
