import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute - Handles role-based access control and status verification
 * 
 * Features:
 * - Role-based access control
 * - Bank verification status checking
 * - Account suspension checking
 * - Redirects to appropriate pages based on status
 */
const ProtectedRoute = ({ allowedRoles = [], children, requireVerified = true }) => {
  const { role, isAuthenticated, isVerified, isSuspended, isPendingVerification } = useAuth();

  // Not authenticated - redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  // Bank account suspended
  if (isSuspended) {
    return <Navigate to="/auth/account-suspended" replace />;
  }

  // Bank pending verification and verification is required
  if (requireVerified && isPendingVerification) {
    return <Navigate to="/auth/verify-email" replace />;
  }

  // Check role-based access
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
