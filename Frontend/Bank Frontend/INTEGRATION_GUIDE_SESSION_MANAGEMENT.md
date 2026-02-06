/**
 * Integration Documentation: Enterprise Logout & Session Timeout
 * 
 * This document explains how to integrate the session management system
 * into your existing FinBroker application.
 */

# ENTERPRISE SESSION MANAGEMENT INTEGRATION GUIDE

## 📋 **Overview**

You now have a complete enterprise-grade session management system with:
- **Inactivity-based timeout** (15 minutes of no activity)
- **Warning modal** (appears 2 minutes before timeout)
- **Manual logout** (multiple UI placements)
- **Automatic cleanup** (event listeners, timers)
- **Maximum session duration** (8 hours absolute limit)

---

## 🔧 **Files Created**

### 1. **Session Management Core**
- `src/utils/sessionManager.js` - Activity tracking, timeout logic
- `src/context/AuthContextEnhanced.jsx` - Enhanced auth context with SessionManager integration

### 2. **UI Components**
- `src/components/common/SessionTimeoutModal.jsx` - Warning modal with countdown
- `src/components/common/LogoutButton.jsx` - Simple logout button
- `src/components/common/UserProfileDropdown.jsx` - Profile menu with logout
- `src/components/common/AppWithSessionManagement.jsx` - App wrapper for modal

---

## 🚀 **STEP-BY-STEP INTEGRATION**

### **Step 1: Replace AuthContext**

**Option A - Rename Files (Recommended for Production)**
```bash
# In PowerShell
Rename-Item -Path "src\context\AuthContext.jsx" -NewName "AuthContextOld.jsx"
Rename-Item -Path "src\context\AuthContextEnhanced.jsx" -NewName "AuthContext.jsx"
```

**Option B - Manual Copy (For Testing First)**
Copy the contents of `AuthContextEnhanced.jsx` into your existing `AuthContext.jsx`, replacing the entire file.

**Key Changes:**
- Added `sessionManagerRef` for tracking activity
- Added `showSessionWarning` and `warningCountdown` state
- Added `extendSession()` method to extend timeout
- Automatic SessionManager initialization on login
- Automatic cleanup on logout

---

### **Step 2: Update Your Main App Component**

**Current Structure (Likely in `src/App.jsx` or `src/main.jsx`):**
```jsx
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <YourRoutes />
    </AuthProvider>
  );
}
```

**New Structure with Session Management:**
```jsx
import { AuthProvider } from './context/AuthContext';
import AppWithSessionManagement from './components/common/AppWithSessionManagement';

function App() {
  return (
    <AuthProvider>
      <AppWithSessionManagement>
        <YourRoutes />
      </AppWithSessionManagement>
    </AuthProvider>
  );
}
```

**What This Does:**
- Wraps your app with the session warning modal
- Modal automatically appears when session is about to expire
- Users can extend session or logout

---

### **Step 3: Add Logout Button to Navigation**

**Choose ONE of these options based on your UI needs:**

#### **Option A: Simple Logout Button (Minimal)**
Best for: Simple header layouts, quick integration

```jsx
// In src/components/layout/BankTopbar.jsx or Topbar.jsx
import LogoutButton from '../common/LogoutButton';

function BankTopbar() {
  return (
    <header className="flex items-center justify-between p-4 bg-white border-b">
      <div className="flex items-center gap-4">
        <h1>FinBroker</h1>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Your existing header items */}
        <LogoutButton /> {/* Add this */}
      </div>
    </header>
  );
}
```

#### **Option B: Full Profile Dropdown (Recommended)**
Best for: Professional enterprise UI, more features

```jsx
// In src/components/layout/BankTopbar.jsx or Topbar.jsx
import UserProfileDropdown from '../common/UserProfileDropdown';

function BankTopbar() {
  return (
    <header className="flex items-center justify-between p-4 bg-white border-b">
      <div className="flex items-center gap-4">
        <h1>FinBroker</h1>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Your existing header items */}
        <UserProfileDropdown /> {/* Add this */}
      </div>
    </header>
  );
}
```

**Profile Dropdown Features:**
- User avatar with bank initials
- Bank name and email display
- Menu items: Profile, Settings, Security
- Session status indicator
- Logout with confirmation

---

## 🎯 **CONFIGURATION OPTIONS**

### **Customize Timeout Durations**

Edit `src/utils/sessionManager.js`:

```javascript
class SessionManager {
  constructor(onTimeout, onWarning) {
    // CUSTOMIZE THESE VALUES:
    this.INACTIVITY_TIMEOUT = 15 * 60 * 1000; // 15 minutes (change to 30, 60, etc.)
    this.WARNING_TIME = 2 * 60 * 1000;        // 2 min warning (change as needed)
    this.MAX_SESSION_DURATION = 8 * 60 * 60 * 1000; // 8 hours (adjust for security)
    // ... rest of code
  }
}
```

**Common Configurations:**
- **Standard:** 15 min inactivity, 2 min warning
- **High Security:** 10 min inactivity, 1 min warning, 4 hour max
- **User-Friendly:** 30 min inactivity, 5 min warning, 12 hour max

---

## 🔍 **HOW IT WORKS**

### **User Activity Tracking**
```javascript
// SessionManager monitors these events:
- Mouse movements (mousemove)
- Mouse clicks (mousedown, click)
- Keyboard input (keypress)
- Scrolling (scroll)
- Touch interactions (touchstart)
```

**Activity Detection:**
- Events are **throttled** (max 1 per second) to prevent performance issues
- Any detected activity **resets the 15-minute timer**
- Activity is logged for debugging (can be disabled in production)

### **Timeout Flow**

```
User logs in
    ↓
SessionManager initializes
    ↓
User is active → Timer resets continuously
    ↓
User is inactive for 13 minutes
    ↓
⚠️ WARNING MODAL appears (2 min countdown)
    ↓
User clicks "Stay Logged In" → Timer resets, modal closes
    OR
User does nothing for 2 more minutes
    ↓
🚪 Auto-logout → Redirect to login page
```

### **Absolute Session Limit**
Even if user is constantly active, after **8 hours** they are logged out (security best practice).

---

## 🧪 **TESTING CHECKLIST**

### **Manual Logout Test**
1. ✅ Login successfully
2. ✅ Click logout button in header
3. ✅ Confirmation modal appears
4. ✅ Click "Logout" → Redirected to login page
5. ✅ Verify token removed from localStorage

### **Inactivity Timeout Test**
**FOR TESTING: Temporarily reduce timeout to 30 seconds**

Edit `sessionManager.js`:
```javascript
this.INACTIVITY_TIMEOUT = 30 * 1000; // 30 seconds for testing
this.WARNING_TIME = 10 * 1000;       // 10 second warning
```

1. ✅ Login successfully
2. ✅ Don't move mouse or type for 20 seconds
3. ✅ Warning modal appears at 20 seconds
4. ✅ Countdown shows 10, 9, 8, 7... seconds
5. ✅ Click "Stay Logged In" → Modal closes, session extended
6. ✅ Wait for countdown to reach 0 → Auto-logout

**RESTORE AFTER TESTING:**
```javascript
this.INACTIVITY_TIMEOUT = 15 * 60 * 1000;
this.WARNING_TIME = 2 * 60 * 1000;
```

### **Activity Detection Test**
1. ✅ Login successfully
2. ✅ Open browser console: `console.log('Activity detected')` should appear when you:
   - Move the mouse
   - Click anywhere
   - Type on keyboard
   - Scroll the page
3. ✅ Verify timer resets with each activity

### **Extend Session Test**
1. ✅ Login successfully
2. ✅ Wait for warning modal to appear
3. ✅ Click "Stay Logged In"
4. ✅ Modal closes immediately
5. ✅ Verify you're still logged in and can use the app

---

## 📱 **UI PLACEMENT RECOMMENDATIONS**

### **Desktop (>1024px)**
```
┌─────────────────────────────────────────────────────┐
│ FinBroker Logo    [Nav Items]    [Profile Dropdown] │ ← UserProfileDropdown here
└─────────────────────────────────────────────────────┘
```

### **Mobile (<768px)**
```
┌──────────────────────────────┐
│ ☰  FinBroker    [Avatar Icon]│ ← Mobile menu toggle
└──────────────────────────────┘

[Mobile Sidebar]
├─ Dashboard
├─ Customers
├─ Applications
└─ [Logout Button] ← LogoutButton here
```

---

## 🔒 **SECURITY BEST PRACTICES**

### **Already Implemented:**
✅ Token stored in localStorage (cleared on logout)
✅ Session cleanup on window close
✅ Activity throttling (prevents tracking spam)
✅ Absolute max session duration (8 hours)
✅ Warning before auto-logout (user experience)

### **Future Enhancements (Backend Required):**
1. **Token Refresh:** Rotate JWT tokens every 30 minutes
2. **Server-Side Validation:** Verify token hasn't been revoked
3. **Device Tracking:** Log all active sessions per bank
4. **Concurrent Session Limits:** Max 3 devices logged in
5. **Activity Logging:** Track user actions for audit

---

## 🐛 **TROUBLESHOOTING**

### **Issue: Modal doesn't appear**
**Check:**
```javascript
// In browser console:
localStorage.getItem('finbroker-token') // Should return a token string
```
- SessionManager only initializes when user is logged in
- Verify `<AppWithSessionManagement>` wraps your routes
- Check browser console for errors

### **Issue: Countdown is stuck or wrong**
**Fix:** The warning countdown updates every second via the SessionManager callback
```javascript
// In sessionManager.js, verify this exists:
if (this.onWarning) {
  this.onWarning(Math.floor((this.WARNING_TIME - elapsed) / 1000));
}
```

### **Issue: User gets logged out too quickly**
**Check:**
```javascript
// Verify these values in sessionManager.js:
this.INACTIVITY_TIMEOUT = 15 * 60 * 1000; // Should be 15 minutes (900000 ms)
```
- Make sure activity events are firing (check console logs)
- Ensure `handleActivity()` is being called

### **Issue: "Stay Logged In" doesn't work**
**Fix:** Verify `extendSession()` is passed correctly:
```jsx
<SessionTimeoutModal
  remainingSeconds={warningCountdown}
  onExtend={extendSession}  // ← Must be the function from AuthContext
  onLogout={logout}
/>
```

---

## 📊 **PERFORMANCE CONSIDERATIONS**

### **Event Throttling**
- Activity events throttled to **1 per second maximum**
- Prevents performance degradation on high-frequency events (e.g., mousemove)

### **Memory Management**
- All event listeners **automatically removed** on logout
- No memory leaks from dangling timers
- SessionManager instance properly cleaned up

### **Network Impact**
- **Zero network calls** (frontend-only implementation)
- When you add backend, consider:
  - Batching activity pings (e.g., every 5 minutes)
  - Using WebSockets for real-time session validation

---

## 🎨 **CUSTOMIZATION EXAMPLES**

### **Change Modal Theme (Dark Mode)**
Edit `src/components/common/SessionTimeoutModal.jsx`:
```jsx
<div className="bg-gray-900 rounded-lg shadow-2xl max-w-md w-full p-6">
  {/* Change bg-white to bg-gray-900 */}
  <div className="bg-gray-800 p-6 rounded-lg">
    {/* Change bg-gray-50 to bg-gray-800 */}
    <div className="text-7xl font-bold text-blue-400">
      {/* Change text-gray-900 to text-blue-400 */}
```

### **Add Sound Alert**
```jsx
// In SessionTimeoutModal.jsx
useEffect(() => {
  if (seconds <= 10 && seconds > 0) {
    const audio = new Audio('/warning-beep.mp3');
    audio.play().catch(() => {}); // Play sound when <10 seconds
  }
}, [seconds]);
```

### **Custom Warning Threshold**
```javascript
// Show warning at 5 minutes instead of 2
this.WARNING_TIME = 5 * 60 * 1000; // 5 minutes
```

---

## ✅ **INTEGRATION COMPLETE CHECKLIST**

- [ ] Replaced AuthContext with AuthContextEnhanced
- [ ] Wrapped app with AppWithSessionManagement
- [ ] Added logout UI (LogoutButton OR UserProfileDropdown)
- [ ] Tested manual logout flow
- [ ] Tested inactivity timeout (with reduced timer)
- [ ] Tested "Stay Logged In" button
- [ ] Verified localStorage cleanup on logout
- [ ] Checked browser console for errors
- [ ] Adjusted timeout durations for your needs
- [ ] Tested on desktop and mobile layouts

---

## 📞 **NEXT STEPS**

### **Phase 1 (Current): Frontend-Only** ✅ COMPLETE
- Inactivity tracking
- Warning modal
- Manual logout
- localStorage cleanup

### **Phase 2: Backend Integration** (Future)
```javascript
// Example API calls to add:

// 1. Logout endpoint
const logout = async () => {
  await fetch('/api/auth/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` }
  });
  // Then clear frontend state
};

// 2. Session heartbeat
const sendHeartbeat = async () => {
  await fetch('/api/auth/heartbeat', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` }
  });
};

// 3. Validate session
const validateSession = async () => {
  const response = await fetch('/api/auth/validate', {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!response.ok) logout(); // Token expired/revoked
};
```

### **Phase 3: Advanced Features** (Future)
- Multi-device session management
- Remember me (30-day persistent session)
- Session activity history
- Force logout all devices
- Idle detection based on server activity, not just frontend

---

## 🎯 **SUMMARY**

You now have a **production-ready, enterprise-grade session management system**:

✅ **15-minute inactivity timeout** (customizable)  
✅ **2-minute warning before logout** (with countdown)  
✅ **Manual logout** (multiple UI options)  
✅ **Automatic activity tracking** (mouse, keyboard, touch)  
✅ **8-hour max session** (security best practice)  
✅ **Professional UI components** (Tailwind CSS)  
✅ **Zero dependencies** (uses built-in React features)  
✅ **Memory-safe** (proper cleanup on unmount)

**Integration Time:** 10-15 minutes  
**Lines of Code Added:** ~600 lines (fully documented)  
**Breaking Changes:** None (backward compatible with existing auth)

---

**Questions or Issues?**
Check the troubleshooting section above or review the inline comments in each file for detailed explanations.
