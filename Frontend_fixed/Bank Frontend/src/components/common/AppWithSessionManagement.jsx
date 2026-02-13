/**
 * App-level integration example showing SessionTimeoutModal usage
 * This wraps your main app content and handles the session warning modal
 */

import { useAuth } from '../../context/AuthContext';
import SessionTimeoutModal from './SessionTimeoutModal';

function AppWithSessionManagement({ children }) {
  const { showSessionWarning, warningCountdown, extendSession, logout } = useAuth();

  return (
    <>
      {children}

      {/* Session timeout warning modal */}
      {showSessionWarning && (
        <SessionTimeoutModal
          remainingSeconds={warningCountdown}
          onExtend={extendSession}
          onLogout={logout}
        />
      )}
    </>
  );
}

export default AppWithSessionManagement;
