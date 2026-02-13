/**
 * AuthForm
 * Shared form wrapper for auth flows
 */

import React from 'react';

export default function AuthForm({ children, className = '', ...props }) {
  return (
    <form className={`space-y-5 ${className}`} {...props}>
      {children}
    </form>
  );
}
