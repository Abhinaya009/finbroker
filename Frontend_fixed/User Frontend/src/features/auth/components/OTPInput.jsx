/**
 * OTPInput
 * Minimal 6-digit OTP input
 */

import React, { useEffect, useMemo, useRef } from 'react';

export default function OTPInput({ value, onChange, length = 6, disabled = false }) {
  const inputRefs = useRef([]);
  const otpValue = value.padEnd(length, '').slice(0, length);
  const digits = useMemo(() => otpValue.split(''), [otpValue]);

  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, length);
  }, [length]);

  const focusIndex = (index) => {
    const el = inputRefs.current[index];
    if (el) el.focus();
  };

  const handleChange = (index, nextValue) => {
    const cleaned = nextValue.replace(/\D/g, '');
    if (!cleaned) {
      const updated = otpValue.split('');
      updated[index] = '';
      onChange(updated.join(''));
      return;
    }

    const chars = cleaned.slice(0, length - index).split('');
    const updated = otpValue.split('');
    chars.forEach((char, offset) => {
      updated[index + offset] = char;
    });
    onChange(updated.join(''));

    const nextFocus = Math.min(index + chars.length, length - 1);
    focusIndex(nextFocus);
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      focusIndex(index - 1);
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (pasted) {
      onChange(pasted.padEnd(length, ''));
      const nextFocus = Math.min(pasted.length, length - 1);
      focusIndex(nextFocus);
    }
  };

  return (
    <div
      className="flex flex-wrap gap-2 sm:gap-3"
      onPaste={handlePaste}
    >
      {digits.map((digit, index) => (
        <div
          key={index}
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white shadow-sm"
        >
          <input
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="tel"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus={index === 0}
            maxLength={1}
            value={digit}
            disabled={disabled}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            className="h-full w-full bg-transparent text-center text-lg font-semibold text-[#043730] outline-none focus:ring-2 focus:ring-[#043730]"
          />
        </div>
      ))}
    </div>
  );
}
