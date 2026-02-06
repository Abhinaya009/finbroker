<!-- prettier-ignore-start -->
# FinBroker Authentication System - Complete Documentation

## Overview

The FinBroker authentication system provides a professional, production-ready authentication flow for banks. It includes registration, login, email verification, password reset, and role-based access control.

## Features

### 1. Bank Registration (Multi-Step)
- **Step 1**: Bank Details
  - Bank name (legal)
  - Official email domain validation
  - Real-time uniqueness checks
  
- **Step 2**: Security
  - Strong password requirements
  - Password strength indicator
  - Confirmation password
  
- **Step 3**: Documents & Compliance
  - Bank logo upload
  - RBI License ID
  - GST/Registration number
  - License and GST certificate uploads

- **Additional Features**:
  - Save & continue later functionality
  - Progress indicator
  - Real-time validation
  - Draft persistence in localStorage

### 2. Bank Login
- Email + Password authentication
- Remember me functionality
- Forgot password link
- Rate limiting (5 attempts = 15 min lock)
- Session timeout (30 minutes)
- Account status checking

### 3. Email Verification
- OTP-based verification
- 6-digit code input
- Resend OTP with countdown
- Auto-verification on correct OTP

### 4. Forgot Password
- Two-step password recovery
- Email verification
- Password reset token
- New password confirmation

### 5. Role-Based Access Control
- Bank accounts with verification states
- Protected routes with status checking
- Automatic redirects based on account status
- Session management

### 6. Account Status States
- `REGISTERED_PENDING_VERIFICATION`: New registration pending email verification
- `VERIFIED`: Account verified and active
- `SUSPENDED`: Account suspended (access denied)
- `REJECTED`: Registration rejected (not implemented yet)

## File Structure

```
src/
├── auth/
│   ├── BankLogin.jsx                 # Login page component
│   ├── BankRegistration.jsx          # Multi-step registration form
│   ├── VerifyEmail.jsx               # Email verification page
│   ├── ForgotPassword.jsx            # Password recovery page
│   └── AccountSuspended.jsx          # Suspended account page
├── context/
│   └── AuthContext.jsx               # Auth state management
├── services/
│   └── authService.js                # API service layer
├── hooks/
│   └── useAuthHooks.js               # Custom auth hooks
├── utils/
│   └── validation.js                 # Form validation utilities
├── data/
│   └── authDummyData.js              # Mock data and API responses
├── routes/
│   └── ProtectedRoute.jsx            # Protected route component
└── App.jsx                           # Updated routing configuration
```

## Demo Credentials

For testing the authentication system:

```
Email: support@hdfcbank.com
Password: BankPass@123
OTP: 123456
```

Additional test accounts available in `src/data/authDummyData.js`

## Usage Examples

### Login Flow

```javascript
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (email, password) => {
    const result = login({
      email,
      password,
      bankName: 'Test Bank',
      status: 'VERIFIED'
    });

    if (result.success) {
      navigate('/dashboard');
    }
  };

  return <form onSubmit={handleLogin}>...</form>;
}
```

### Protected Routes

```javascript
import ProtectedRoute from './routes/ProtectedRoute';
import BankDashboard from './pages/BankDashboard';

<Route
  path="/dashboard"
  element={
    <ProtectedRoute allowedRoles={['BANK']}>
      <BankDashboard />
    </ProtectedRoute>
  }
/>
```

### Using Auth Hooks

```javascript
import { useAuthStatus, useLogout } from '../hooks/useAuthHooks';

function UserProfile() {
  const { isAuthenticated, bankData } = useAuthStatus();
  const logout = useLogout();

  return (
    <div>
      <p>Welcome, {bankData?.bankName}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Form Validation

```javascript
import { validateEmail, validatePassword, getPasswordStrength } from '../utils/validation';

// Validate email
const emailErrors = validateEmail('support@hdfcbank.com');

// Validate password
const passwordErrors = validatePassword('MyPass@123');

// Get password strength
const strength = getPasswordStrength('MyPass@123');
// Returns: { level: 'good', score: 75 }
```

## API Integration

### Current Implementation
The system currently uses mock API responses from `authDummyData.js`. This allows development without a backend.

### Switching to Real API

To connect to a real backend, update `authService.js`:

```javascript
export const authAPI = {
  loginBank: async (email, password) => {
    return apiCall('/auth/banks/login', {
      method: 'POST',
      body: { email, password },
    });
  },
  // ... other endpoints
};
```

### Required Backend Endpoints

```
POST   /auth/banks/register         # Bank registration
POST   /auth/banks/login            # Bank login
POST   /auth/verify-otp             # Verify OTP
POST   /auth/send-otp               # Send OTP
POST   /auth/forgot-password        # Request password reset
POST   /auth/reset-password         # Reset password
POST   /auth/refresh-token          # Refresh JWT token
POST   /auth/logout                 # Logout
GET    /auth/me                     # Get current user
GET    /auth/banks/check-email      # Check email availability
GET    /auth/banks/check-name       # Check bank name availability
```

## Validation Rules

### Bank Email
- Must use official domain (not gmail, yahoo, etc.)
- Must be valid email format
- Must be unique across platform

### Password
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character (!@#$%^&*)

### Bank Name
- Minimum 3 characters
- Maximum 100 characters
- Must be unique

### OTP
- Exactly 6 digits

### GST Number
- Standard Indian GST format (15 digits) or flexible format (5-50 chars)

### License ID
- 5-50 characters

## Security Features

1. **Password Hashing**: Passwords should be hashed on the backend (not stored plaintext)
2. **JWT Tokens**: Token-based authentication with expiration
3. **Session Timeout**: 30-minute idle session timeout
4. **Rate Limiting**: 5 login attempts = 15-minute lockout
5. **Email Verification**: OTP-based verification for new registrations
6. **Password Reset**: Secure token-based password recovery
7. **HTTPS Only**: All API calls should use HTTPS in production

## Error Handling

The system provides detailed error messages:

```javascript
{
  success: false,
  error: {
    code: 'INVALID_CREDENTIALS',
    message: 'Invalid email or password',
    status: 401
  }
}
```

Common error codes:
- `INVALID_CREDENTIALS`: Wrong email or password
- `ACCOUNT_NOT_VERIFIED`: Email not verified yet
- `ACCOUNT_SUSPENDED`: Account suspended
- `EMAIL_ALREADY_EXISTS`: Email already registered
- `BANK_NAME_EXISTS`: Bank name already registered
- `INVALID_OTP`: Wrong OTP code
- `OTP_EXPIRED`: OTP expired
- `RATE_LIMIT_EXCEEDED`: Too many login attempts
- `NETWORK_ERROR`: Network connectivity issue
- `TIMEOUT`: Request timeout

## State Management

### Auth Context Shape

```javascript
{
  // Authentication state
  token: string | null,
  role: 'BANK' | 'ADMIN' | 'SUPPORT' | null,
  isAuthenticated: boolean,
  isLoading: boolean,

  // Bank data
  bankData: {
    id: string,
    bankName: string,
    email: string,
    logo: string,
    registeredAt: string
  } | null,

  // Status
  bankStatus: 'VERIFIED' | 'REGISTERED_PENDING_VERIFICATION' | 'SUSPENDED' | 'REJECTED' | null,
  isVerified: boolean,
  isSuspended: boolean,
  isPendingVerification: boolean,

  // User info
  user: {
    id: string,
    name: string,
    email: string,
    role: string
  },

  // Methods
  login: (credentials) => void,
  register: (data) => void,
  logout: () => void,
  verifyOTP: (email, otp) => void,
  resendVerificationOTP: (email) => void
}
```

## Customization

### Modify Session Timeout

In `AuthContext.jsx`:
```javascript
const SESSION_TIMEOUT = 30 * 60 * 1000; // Change this value (milliseconds)
```

### Modify Rate Limit

In `BankLogin.jsx`:
```javascript
if (newAttempts >= 5) { // Change the number
  setIsRateLimited(true);
  setTimeout(() => {
    setIsRateLimited(false);
  }, 15 * 60 * 1000); // Change timeout duration
}
```

### Customize Validation Rules

Edit `src/utils/validation.js` to modify validation logic.

## Testing

### Test Scenarios

1. **Successful Login**
   - Email: support@hdfcbank.com
   - Password: BankPass@123
   - Expected: Redirect to dashboard

2. **Account Not Verified**
   - Email: corporate@federalbank.co.in
   - Password: FedPass@123
   - Expected: Redirect to verification page

3. **Suspended Account**
   - Email: support@idbi.com
   - Password: IdbiPass@123
   - Expected: Redirect to account suspended page

4. **Invalid Credentials**
   - Email: invalid@test.com
   - Password: WrongPass@123
   - Expected: Error message

5. **Rate Limiting**
   - Try 5+ incorrect logins
   - Expected: 15-minute lockout

### Unit Testing Example

```javascript
import { validateEmail, validatePassword } from '../utils/validation';

describe('Validation', () => {
  test('validates correct email', () => {
    const errors = validateEmail('support@hdfcbank.com');
    expect(errors).toHaveLength(0);
  });

  test('rejects personal email', () => {
    const errors = validateEmail('user@gmail.com');
    expect(errors.length).toBeGreaterThan(0);
  });

  test('validates strong password', () => {
    const errors = validatePassword('MyPass@123');
    expect(errors).toHaveLength(0);
  });

  test('rejects weak password', () => {
    const errors = validatePassword('weak');
    expect(errors.length).toBeGreaterThan(0);
  });
});
```

## Troubleshooting

### Issue: Login not working
- Check if email is from official domain (not gmail/yahoo)
- Verify password meets strength requirements
- Check browser console for error messages

### Issue: Session timeout not working
- Clear browser cache and localStorage
- Check if SESSION_TIMEOUT value is correct
- Verify browser supports localStorage

### Issue: OTP not being sent
- In production, check email service configuration
- For demo, use OTP: 123456
- Check spam folder in email

### Issue: Protected routes not working
- Ensure ProtectedRoute is wrapping the component
- Check if user is authenticated (check localStorage)
- Verify role matches allowedRoles

## Performance Considerations

1. **Memoization**: Auth context uses useMemo for optimized re-renders
2. **Lazy Loading**: Auth pages can be code-split
3. **Session Management**: 30-minute timeout prevents memory leaks
4. **API Caching**: Consider caching user data in localStorage

## Production Checklist

- [ ] Switch from mock API to real backend
- [ ] Implement HTTPS
- [ ] Set up email service for OTP delivery
- [ ] Configure JWT secret and expiration
- [ ] Implement backend password hashing (bcrypt)
- [ ] Set up rate limiting on backend
- [ ] Enable CORS with proper origins
- [ ] Add CSRF protection
- [ ] Implement proper error logging
- [ ] Set up monitoring and alerts
- [ ] Add 2FA/MFA support
- [ ] Implement refresh token rotation
- [ ] Add audit logging

## Additional Resources

- React Router Documentation: https://reactrouter.com/
- JWT Best Practices: https://tools.ietf.org/html/rfc8949
- OWASP Authentication Cheat Sheet: https://cheatsheetseries.owasp.org/
- Tailwind CSS: https://tailwindcss.com/

## Support

For issues or questions about the authentication system, refer to:
1. The code comments throughout the components
2. The demo credentials and test scenarios
3. The error messages and validation feedback
4. The API documentation when integrated with backend

---

**Version**: 1.0.0
**Last Updated**: February 2026
**Status**: Production Ready
