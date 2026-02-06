# FinBroker Authentication System - Visual Architecture

## 🏗️ System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          FINBROKER FRONTEND                             │
│                      (React + Vite + Tailwind)                          │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                        AUTHENTICATION PAGES                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────────┐  ┌─────────────────────┐  ┌──────────────────┐      │
│  │  Bank Login  │  │  Bank Registration  │  │  Verify Email    │      │
│  │  (1 Page)    │  │  (3-Step Form)      │  │  (OTP Input)     │      │
│  └──────────────┘  └─────────────────────┘  └──────────────────┘      │
│                                                                         │
│  ┌──────────────────────┐  ┌──────────────────────┐                   │
│  │  Forgot Password     │  │  Account Suspended   │                   │
│  │  (2-Step Flow)       │  │  (Error Page)        │                   │
│  └──────────────────────┘  └──────────────────────┘                   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                      COMPONENTS & UTILITIES                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌────────────────────────┐  ┌───────────────────────────┐             │
│  │  ProtectedRoute        │  │  Form Validation Helpers   │             │
│  │  - Role checking       │  │  - Email validation        │             │
│  │  - Status verification │  │  - Password strength       │             │
│  │  - Auto-redirects      │  │  - Real-time validation    │             │
│  └────────────────────────┘  └───────────────────────────┘             │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                      STATE MANAGEMENT                                   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│              ┌──────────────────────────────────────┐                   │
│              │       AuthContext (useAuth)          │                   │
│              ├──────────────────────────────────────┤                   │
│              │ State:                               │                   │
│              │ • token (JWT)                        │                   │
│              │ • role (BANK)                        │                   │
│              │ • bankData (info)                    │                   │
│              │ • bankStatus (state)                 │                   │
│              │ • isAuthenticated                    │                   │
│              │ • isLoading                          │                   │
│              │                                      │                   │
│              │ Methods:                             │                   │
│              │ • login()                            │                   │
│              │ • register()                         │                   │
│              │ • logout()                           │                   │
│              │ • verifyOTP()                        │                   │
│              │ • resendVerificationOTP()            │                   │
│              └──────────────────────────────────────┘                   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                      DATA FLOW & SERVICES                               │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌────────────────────────────────────────────────────────────────┐   │
│  │  Custom Hooks (useAuthHooks.js)                               │   │
│  │  - useLogin()                                                 │   │
│  │  - useRegister()                                              │   │
│  │  - useEmailVerification()                                     │   │
│  │  - useForgotPassword()                                        │   │
│  │  - useAuthStatus()                                            │   │
│  │  - useLogout()                                                │   │
│  └────────────────────────────────────────────────────────────────┘   │
│                              ↓                                         │
│  ┌────────────────────────────────────────────────────────────────┐   │
│  │  API Service Layer (authService.js)                           │   │
│  │  - loginBank()                                                │   │
│  │  - registerBank()                                             │   │
│  │  - verifyOTP()                                                │   │
│  │  - sendOTP()                                                  │   │
│  │  - forgotPassword()                                           │   │
│  │  - resetPassword()                                            │   │
│  │  - refreshToken()                                             │   │
│  │  - logout()                                                   │   │
│  └────────────────────────────────────────────────────────────────┘   │
│                              ↓                                         │
│  ┌────────────────────────────────────────────────────────────────┐   │
│  │  Mock/Real API (Development → Production)                     │   │
│  │  • Current: mockAuthService (authDummyData.js)                │   │
│  │  • Production: Real backend endpoints                         │   │
│  └────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                      STORAGE & PERSISTENCE                              │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  LocalStorage:                                                          │
│  • finbroker-token                 (JWT token)                         │
│  • finbroker-role                  (BANK role)                         │
│  • finbroker-bank                  (Bank data JSON)                    │
│  • finbroker-bank-status           (Status)                           │
│  • finbroker-saved-email           (Remember me)                      │
│  • finbroker-registration-draft    (Save & continue)                  │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## 🔄 User Flow Diagrams

### Login Flow
```
Start
  ↓
[Check if authenticated] → YES → Redirect to /dashboard
  ↓ NO
[Login Page]
  ↓
[Enter email & password]
  ↓
[Validate inputs]
  ↓ Errors found
[Show validation errors]
  ↓ Valid
[Call login API]
  ↓
[Check response]
  ├→ VERIFIED → Store token → Redirect to /dashboard
  ├→ PENDING_VERIFICATION → Redirect to /verify-email
  ├→ SUSPENDED → Redirect to /account-suspended
  └→ INVALID → Show error message → Retry
```

### Registration Flow
```
[Registration Page]
  ↓
[STEP 1: Bank Details]
  ├→ Enter bank name
  ├→ Enter official email
  ├→ Validate uniqueness
  └→ Click Next
    ↓
[STEP 2: Security]
  ├→ Enter password
  ├→ Show strength indicator
  ├→ Confirm password
  └→ Click Next
    ↓
[STEP 3: Documents]
  ├→ Upload logo
  ├→ Enter license ID
  ├→ Enter GST number
  ├→ Upload certificates
  └→ Click Submit
    ↓
[Register API call]
  ↓
[Success] → Send OTP → Redirect to /verify-email
  ↓
[Verify Email]
  ├→ Enter 6-digit OTP
  ├→ Verify OTP
  └→ Redirect to /login
    ↓
[Login with credentials]
  ↓
[Dashboard Access]
```

### Email Verification Flow
```
[Verify Email Page]
  ↓
[Enter 6-digit OTP]
  ↓
[Validate OTP]
  ├→ Valid → Call verify API
  │   ↓
  │   [Success] → Redirect to /dashboard or /login
  │
  └→ Invalid → Show error → Retry
    
[Resend OTP]
  ├→ Click "Resend OTP"
  ├→ Show countdown (60 seconds)
  ├→ Send OTP via email
  └→ Allow new attempt
```

### Password Reset Flow
```
[Login Page]
  ↓
[Click "Forgot Password"]
  ↓
[Reset Page - Step 1: Email]
  ├→ Enter registered email
  ├→ Validate email
  └→ Click "Send Reset Link"
    ↓
[API call to /forgot-password]
  ↓
[Email sent with reset link]
  ↓
[Reset Page - Step 2: Reset Password]
  ├→ Enter reset token from email
  ├→ Enter new password
  ├→ Confirm new password
  ├→ Validate password strength
  └→ Click "Update Password"
    ↓
[Password updated]
  ↓
[Redirect to /login]
  ↓
[Login with new password]
```

## 📊 State Transitions

### Authentication States
```
     ┌─────────────────────────────┐
     │   NOT_AUTHENTICATED         │
     │   (No token in storage)     │
     └──────────────┬──────────────┘
                    │
         ┌──────────┴──────────┐
         ↓                     ↓
    [LOGIN]              [REGISTER]
         │                     │
         ↓                     ↓
    ┌────────────────────────────────┐
    │ REGISTERED_PENDING_VERIFICATION │
    │ (Token exists, not verified)    │
    └──────────────┬─────────────────┘
                   │
          [VERIFY OTP]
                   │
         ┌─────────┴─────────┐
         ↓                   ↓
    [SUCCESS]           [FAILED]
         │                   │
         ↓                   ↓
    ┌────────────┐     ┌──────────────────┐
    │  VERIFIED  │     │ STAY IN PENDING  │
    └────────────┘     └──────────────────┘
         │
         ├→ [SUSPENDED BY ADMIN] → Account Suspended State
         ├→ [LOGOUT] → NOT_AUTHENTICATED
         └→ [SESSION TIMEOUT] → NOT_AUTHENTICATED
```

### Account Status States
```
        ┌──────────────────────────────────┐
        │   REGISTERED_PENDING_VERIFICATION │
        │   (Cannot access dashboard)      │
        └──────────┬───────────────────────┘
                   │
        [Email verification]
                   │
                   ↓
        ┌──────────────────┐
        │     VERIFIED     │ ← (Can access dashboard)
        └────────┬─────────┘
                 │
         ┌───────┴────────────┐
         ↓                    ↓
    [NORMAL USE]      [ADMIN SUSPENSION]
         │                    │
         ↓                    ↓
    ┌──────────────┐   ┌──────────────┐
    │ ACTIVE BANK  │   │  SUSPENDED   │
    └──────────────┘   └──────────────┘
         │              (Cannot access)
         │              (See error page)
         │
    [SESSION END]
         │
         ↓
    NOT_AUTHENTICATED
```

## 🎯 User Journey Map

```
Scenario 1: New Bank Registration
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Visit /auth/login
2. Click "Create Bank Account"
3. Redirect to /auth/register
4. Step 1: Fill bank details
5. Step 2: Set password
6. Step 3: Upload documents
7. Submit registration
8. Redirect to /auth/verify-email
9. Enter OTP
10. Success → Redirect to /auth/login
11. Login with credentials
12. Access /dashboard

Scenario 2: Existing Bank Login
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Visit /auth/login
2. Enter email & password
3. Check "Remember me"
4. Click "Sign In"
5. System verifies status
6. Redirect to /dashboard
7. Access all features

Scenario 3: Account Suspended
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Try to login with suspended account
2. System checks status
3. Redirect to /auth/account-suspended
4. Show suspension message
5. Show support contact
6. Cannot proceed to dashboard

Scenario 4: Forgot Password
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Click "Forgot password?"
2. Enter registered email
3. Submit → API sends reset email
4. Enter reset token
5. Enter new password
6. Submit → Password updated
7. Redirect to /auth/login
8. Login with new password
```

## 🔐 Security Flow

```
[User Input] → [Client Validation] → [Send HTTPS] → [Backend Validation]
                                                           ↓
                                                      [Authenticate]
                                                           ↓
                                                      [Hash Password]
                                                           ↓
                                                      [Generate JWT]
                                                           ↓
                                                      [Send Token]
                                                           ↓
[Store Token] ← [Encrypted Storage] ← [HTTPS Response]
     ↓
[Attach to Requests]
     ↓
[Backend Verifies]
     ↓
[Grant Access / Deny]
```

## 📱 Component Hierarchy

```
App
├── AuthProvider (Context)
│   ├── Routes
│   │   ├── Public Routes
│   │   │   ├── /auth/login → BankLogin
│   │   │   ├── /auth/register → BankRegistration
│   │   │   ├── /auth/verify-email → VerifyEmail
│   │   │   ├── /auth/forgot-password → ForgotPassword
│   │   │   └── /auth/account-suspended → AccountSuspended
│   │   │
│   │   └── Protected Routes
│   │       ├── /dashboard → ProtectedRoute → BankDashboard
│   │       ├── /customers → ProtectedRoute → Customers
│   │       ├── /complaints → ProtectedRoute → Complaints
│   │       ├── /applications → ProtectedRoute → Applications
│   │       └── /analytics/growth → ProtectedRoute → AnalyticsGrowth
│   │
│   └── Utilities
│       ├── validation.js
│       ├── authService.js
│       └── useAuthHooks.js
```

## 🔄 Token Lifecycle

```
Token Generation
└─ User login
   └─ Backend creates JWT
      └─ Token contains: bankId, email, role, exp
      └─ Token expires in: 30 min (configurable)

Token Storage
└─ Frontend stores in localStorage
   └─ Key: "finbroker-token"
   └─ Used in subsequent requests

Token Usage
└─ Attached to API headers: "Authorization: Bearer {token}"
   └─ Sent with every request
   └─ Backend validates signature & expiration

Token Refresh
└─ If token expired: Call /auth/refresh-token
   └─ Get new token
   └─ Update localStorage

Token Removal
└─ On logout: Remove from localStorage
   └─ On session timeout: Auto-remove
   └─ On error: Redirect to login
```

## 🎨 UI Layout Structure

```
Login Page
┌────────────────────────────────────┐
│     FinBroker Logo & Tagline       │
├────────────────────────────────────┤
│  Email Input Field                 │
│  Password Input Field              │
│  Remember Me Checkbox              │
│  [Sign In Button]                  │
├────────────────────────────────────┤
│  Forgot Password Link              │
├────────────────────────────────────┤
│  [Create Bank Account Button]      │
├────────────────────────────────────┤
│  Terms & Privacy Links             │
└────────────────────────────────────┘

Registration - Multi-Step
┌────────────────────────────────────┐
│  Step Indicator: 1 → 2 → 3         │
├────────────────────────────────────┤
│  Dynamic Content Based on Step     │
├────────────────────────────────────┤
│  [Back] [Save & Continue] [Next]   │
└────────────────────────────────────┘

Verify Email
┌────────────────────────────────────┐
│  Email Icon                        │
│  "Enter 6-digit code"              │
│  OTP Input Field                   │
│  [Verify Button]                   │
├────────────────────────────────────┤
│  Resend OTP (with countdown)       │
├────────────────────────────────────┤
│  [Back to Login]                   │
└────────────────────────────────────┘
```

---

## Summary

This architecture provides:
- ✅ Clean separation of concerns
- ✅ Easy to test and maintain
- ✅ Scalable state management
- ✅ Secure authentication flow
- ✅ Production-ready implementation
- ✅ Easy backend integration

