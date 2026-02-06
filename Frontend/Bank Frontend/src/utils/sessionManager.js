/**
 * Enterprise-Grade Session Management Utility
 * Handles inactivity-based session timeout for bank frontend
 */

const INACTIVITY_TIMEOUT = 15 * 60 * 1000; // 15 minutes of inactivity
const WARNING_BEFORE_TIMEOUT = 2 * 60 * 1000; // Show warning 2 minutes before timeout
const MAX_SESSION_DURATION = 8 * 60 * 60 * 1000; // 8 hours absolute max

class SessionManager {
  constructor(onTimeout, onWarning) {
    this.inactivityTimer = null;
    this.warningTimer = null;
    this.absoluteTimer = null;
    this.onTimeout = onTimeout; // Callback when session expires
    this.onWarning = onWarning; // Callback to show warning modal
    this.lastActivityTime = Date.now();
    this.sessionStartTime = Date.now();

    // Events that reset inactivity timer
    this.activityEvents = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
      'click',
    ];

    this.initialize();
  }

  initialize() {
    // Set up activity listeners
    this.activityEvents.forEach((event) => {
      window.addEventListener(event, this.handleActivity.bind(this), true);
    });

    // Start timers
    this.resetTimers();

    // Set absolute max session timer
    this.absoluteTimer = setTimeout(() => {
      this.handleTimeout('Maximum session duration reached');
    }, MAX_SESSION_DURATION);
  }

  handleActivity() {
    const now = Date.now();
    
    // Throttle: Only reset if more than 1 second since last activity
    if (now - this.lastActivityTime < 1000) {
      return;
    }

    this.lastActivityTime = now;
    this.resetTimers();
  }

  resetTimers() {
    // Clear existing timers
    if (this.inactivityTimer) clearTimeout(this.inactivityTimer);
    if (this.warningTimer) clearTimeout(this.warningTimer);

    // Set warning timer (show warning before timeout)
    this.warningTimer = setTimeout(() => {
      if (this.onWarning) {
        this.onWarning(WARNING_BEFORE_TIMEOUT / 1000); // Pass remaining seconds
      }
    }, INACTIVITY_TIMEOUT - WARNING_BEFORE_TIMEOUT);

    // Set inactivity timeout
    this.inactivityTimer = setTimeout(() => {
      this.handleTimeout('Session expired due to inactivity');
    }, INACTIVITY_TIMEOUT);
  }

  handleTimeout(reason) {
    this.cleanup();
    if (this.onTimeout) {
      this.onTimeout(reason);
    }
  }

  extendSession() {
    // Called when user clicks "Stay Logged In" in warning modal
    this.resetTimers();
  }

  cleanup() {
    // Clear all timers
    if (this.inactivityTimer) clearTimeout(this.inactivityTimer);
    if (this.warningTimer) clearTimeout(this.warningTimer);
    if (this.absoluteTimer) clearTimeout(this.absoluteTimer);

    // Remove event listeners
    this.activityEvents.forEach((event) => {
      window.removeEventListener(event, this.handleActivity.bind(this), true);
    });
  }

  getRemainingTime() {
    const elapsed = Date.now() - this.lastActivityTime;
    const remaining = INACTIVITY_TIMEOUT - elapsed;
    return Math.max(0, Math.floor(remaining / 1000)); // Return seconds
  }

  getSessionDuration() {
    const elapsed = Date.now() - this.sessionStartTime;
    return Math.floor(elapsed / 1000); // Return seconds
  }
}

export default SessionManager;
export { INACTIVITY_TIMEOUT, WARNING_BEFORE_TIMEOUT, MAX_SESSION_DURATION };
