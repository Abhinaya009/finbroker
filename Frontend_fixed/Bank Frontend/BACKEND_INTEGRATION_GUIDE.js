// BACKEND INTEGRATION GUIDE
// How to connect the FinBroker authentication system to your real backend

// ============================================================================
// STEP 1: UPDATE API_BASE_URL
// ============================================================================

// File: src/services/authService.js
// Change this line to your backend URL:

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Add to .env file:
// REACT_APP_API_URL=https://api.finbroker.com/api
// REACT_APP_API_TIMEOUT=10000


// ============================================================================
// STEP 2: ENABLE REAL API CALLS
// ============================================================================

// In authService.js, update each function to use real API instead of mock:

// BEFORE (Mock):
export const authAPI = {
  loginBank: async (email, password) => {
    return mockAuthService.login(email, password);
  }
};

// AFTER (Real API):
export const authAPI = {
  loginBank: async (email, password) => {
    return apiCall('/auth/banks/login', {
      method: 'POST',
      body: { email, password },
    });
  }
};


// ============================================================================
// STEP 3: REQUIRED BACKEND ENDPOINTS
// ============================================================================

/*
Your backend must implement these endpoints:

1. REGISTRATION
   POST /api/auth/banks/register
   Request body:
   {
     "bankName": "HDFC Bank",
     "email": "support@hdfcbank.com",
     "password": "encrypted_password",
     "licenseId": "RBI-HDFC-2024-001",
     "gstNumber": "27AABCU1234G1Z0",
     "logo": "base64_image"
   }
   Response:
   {
     "success": true,
     "data": {
       "bankId": "bank-001",
       "email": "support@hdfcbank.com",
       "bankName": "HDFC Bank",
       "status": "REGISTERED_PENDING_VERIFICATION"
     }
   }

2. LOGIN
   POST /api/auth/banks/login
   Request body:
   {
     "email": "support@hdfcbank.com",
     "password": "user_password"
   }
   Response:
   {
     "success": true,
     "data": {
       "token": "eyJhbGciOiJIUzI1NiIs...",
       "bank": {
         "id": "bank-001",
         "bankName": "HDFC Bank",
         "email": "support@hdfcbank.com",
         "logo": "https://...",
         "status": "VERIFIED"
       }
     }
   }

3. SEND OTP
   POST /api/auth/send-otp
   Request body:
   {
     "email": "support@hdfcbank.com"
   }
   Response:
   {
     "success": true,
     "data": {
       "message": "OTP sent to your email",
       "expiresIn": 300
     }
   }

4. VERIFY OTP
   POST /api/auth/verify-otp
   Request body:
   {
     "email": "support@hdfcbank.com",
     "otp": "123456"
   }
   Response:
   {
     "success": true,
     "data": {
       "message": "Email verified successfully",
       "verified": true
     }
   }

5. FORGOT PASSWORD
   POST /api/auth/forgot-password
   Request body:
   {
     "email": "support@hdfcbank.com"
   }
   Response:
   {
     "success": true,
     "data": {
       "message": "Password reset link sent to your email"
     }
   }

6. RESET PASSWORD
   POST /api/auth/reset-password
   Request body:
   {
     "token": "reset_token_from_email",
     "newPassword": "NewPassword@123"
   }
   Response:
   {
     "success": true,
     "data": {
       "message": "Password updated successfully"
     }
   }

7. GET CURRENT USER
   GET /api/auth/me
   Headers:
   {
     "Authorization": "Bearer jwt_token"
   }
   Response:
   {
     "success": true,
     "data": {
       "id": "bank-001",
       "bankName": "HDFC Bank",
       "email": "support@hdfcbank.com",
       "role": "BANK",
       "status": "VERIFIED"
     }
   }

8. LOGOUT
   POST /api/auth/logout
   Headers:
   {
     "Authorization": "Bearer jwt_token"
   }
   Response:
   {
     "success": true,
     "data": {
       "message": "Logged out successfully"
     }
   }

9. REFRESH TOKEN
   POST /api/auth/refresh-token
   Headers:
   {
     "Authorization": "Bearer jwt_token"
   }
   Response:
   {
     "success": true,
     "data": {
       "token": "new_jwt_token"
     }
   }

10. CHECK EMAIL AVAILABILITY
    GET /api/auth/banks/check-email?email=support@hdfcbank.com
    Response:
    {
      "success": true,
      "data": {
        "available": true
      }
    }

11. CHECK BANK NAME AVAILABILITY
    GET /api/auth/banks/check-name?name=HDFC%20Bank
    Response:
    {
      "success": true,
      "data": {
        "available": true
      }
    }
*/


// ============================================================================
// STEP 4: ERROR RESPONSE FORMAT
// ============================================================================

/*
Backend should return errors in this format:

{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "status": 400,
    "details": {} // optional additional info
  }
}

Common error codes to implement:
- INVALID_CREDENTIALS
- ACCOUNT_NOT_VERIFIED
- ACCOUNT_SUSPENDED
- EMAIL_ALREADY_EXISTS
- BANK_NAME_EXISTS
- INVALID_OTP
- OTP_EXPIRED
- RATE_LIMIT_EXCEEDED
- INVALID_TOKEN
- TOKEN_EXPIRED
- NETWORK_ERROR
- VALIDATION_ERROR
- INTERNAL_SERVER_ERROR
*/


// ============================================================================
// STEP 5: JWT TOKEN STRUCTURE
// ============================================================================

/*
Your JWT tokens should include:

Header:
{
  "alg": "HS256",
  "typ": "JWT"
}

Payload:
{
  "bankId": "bank-001",
  "email": "support@hdfcbank.com",
  "role": "BANK",
  "status": "VERIFIED",
  "iat": 1643000000,
  "exp": 1643003600,
  "iss": "finbroker",
  "sub": "bank-001"
}

Signature: HS256(base64UrlEncode(header) + "." + base64UrlEncode(payload), secret)
*/


// ============================================================================
// STEP 6: CORS CONFIGURATION
// ============================================================================

/*
Backend CORS configuration example (Node.js/Express):

const cors = require('cors');

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
*/


// ============================================================================
// STEP 7: AUTHENTICATION HEADER
// ============================================================================

/*
Frontend automatically sends JWT in Authorization header:

headers: {
  'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIs...'
}

Backend should:
1. Extract token from header
2. Verify JWT signature
3. Check token expiration
4. Return user data if valid
5. Return 401 if invalid/expired
*/


// ============================================================================
// STEP 8: PASSWORD HASHING
// ============================================================================

/*
Backend MUST hash passwords before storing:

Example (Node.js with bcrypt):

const bcrypt = require('bcrypt');

// On registration/password reset:
const saltRounds = 10;
const hashedPassword = await bcrypt.hash(password, saltRounds);
// Store hashedPassword in database

// On login:
const passwordMatch = await bcrypt.compare(loginPassword, storedHash);
*/


// ============================================================================
// STEP 9: EMAIL SERVICE INTEGRATION
// ============================================================================

/*
For OTP and password reset emails, integrate an email service:

Options:
1. SendGrid
2. AWS SES
3. Gmail SMTP
4. Mailgun
5. Your custom email service

Email templates needed:
1. Email verification OTP - "Your FinBroker verification code is: {OTP}"
2. Password reset link - "Click here to reset your password: {RESET_LINK}"
3. Welcome email - "Welcome to FinBroker, {BANK_NAME}"
4. Account suspended notification
5. Registration confirmation
*/


// ============================================================================
// STEP 10: ENVIRONMENT VARIABLES
// ============================================================================

/*
Create .env file in your project root:

# API Configuration
REACT_APP_API_URL=https://api.finbroker.com/api
REACT_APP_API_TIMEOUT=10000

# Feature Flags
REACT_APP_ENABLE_MFA=false
REACT_APP_ENABLE_2FA=false

# Sentry/Error Tracking (optional)
REACT_APP_SENTRY_DSN=

# Analytics (optional)
REACT_APP_ANALYTICS_ID=
*/


// ============================================================================
// STEP 11: MIGRATION CHECKLIST
// ============================================================================

/*
When switching from mock to real API:

□ Update API_BASE_URL in authService.js
□ Create .env file with real API URL
□ Implement all required backend endpoints
□ Set up JWT secret and expiration
□ Implement password hashing (bcrypt)
□ Set up email service for OTP/reset
□ Implement rate limiting on backend
□ Configure CORS properly
□ Set up error handling
□ Test all authentication flows
□ Set up monitoring and logging
□ Enable HTTPS in production
□ Test with real database
□ Set up backup and recovery
□ Document API changes
□ Deploy to staging first
*/


// ============================================================================
// STEP 12: TESTING YOUR INTEGRATION
// ============================================================================

/*
Test script to verify all endpoints:

const testAuth = async () => {
  try {
    // 1. Register
    const registerRes = await fetch('http://localhost:3001/api/auth/banks/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bankName: 'Test Bank',
        email: 'test@testbank.com',
        password: 'TestPass@123',
        licenseId: 'RBI-TEST-001',
        gstNumber: '27AABCU1234G1Z0'
      })
    });
    console.log('Register:', await registerRes.json());

    // 2. Login
    const loginRes = await fetch('http://localhost:3001/api/auth/banks/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@testbank.com',
        password: 'TestPass@123'
      })
    });
    const loginData = await loginRes.json();
    console.log('Login:', loginData);

    // 3. Get current user
    if (loginData.success) {
      const userRes = await fetch('http://localhost:3001/api/auth/me', {
        headers: { 'Authorization': `Bearer ${loginData.data.token}` }
      });
      console.log('Current User:', await userRes.json());
    }
  } catch (error) {
    console.error('Test failed:', error);
  }
};

testAuth();
*/


// ============================================================================
// STEP 13: PRODUCTION DEPLOYMENT CHECKLIST
// ============================================================================

/*
Before deploying to production:

Security:
□ All API calls use HTTPS
□ JWT secret is strong and secure
□ Passwords are hashed with bcrypt
□ Rate limiting is implemented
□ CORS is properly configured
□ Input validation on backend
□ SQL injection prevention
□ CSRF protection
□ XSS prevention

Performance:
□ API endpoints optimized
□ Database queries optimized
□ Caching implemented
□ CDN configured for static assets
□ Load testing completed

Monitoring:
□ Error logging set up (Sentry/LogRocket)
□ API performance monitoring
□ User analytics
□ Uptime monitoring
□ Email delivery monitoring

Backup & Recovery:
□ Database backups scheduled
□ Backup verification tested
□ Disaster recovery plan
□ Documentation updated

Compliance:
□ GDPR compliance
□ Data protection
□ Security audit completed
□ Privacy policy updated
□ Terms of service updated
*/


// ============================================================================
// STEP 14: TROUBLESHOOTING COMMON ISSUES
// ============================================================================

/*
Issue: CORS error
Solution: Check backend CORS configuration, ensure frontend URL is whitelisted

Issue: JWT expired
Solution: Implement token refresh endpoint, handle 401 responses

Issue: Email not received
Solution: Check email service configuration, verify email templates

Issue: Rate limiting not working
Solution: Implement on backend using Redis or database counter

Issue: Password validation fails
Solution: Ensure backend and frontend validation rules match

Issue: Login redirect loops
Solution: Check auth context state, ensure token is properly stored

Issue: API timeout
Solution: Increase API_TIMEOUT in environment, optimize backend queries

Issue: HTTPS certificate error
Solution: Use valid SSL certificate, update API URL to https
*/


// ============================================================================
// STEP 15: SUPPORT & MAINTENANCE
// ============================================================================

/*
Documentation:
- Backend API documentation (Swagger/OpenAPI)
- Postman collection for testing
- Database schema documentation
- Architecture diagrams
- Deployment guide

Monitoring:
- Set up error tracking (Sentry)
- Configure analytics
- Monitor API response times
- Track failed login attempts
- Monitor email delivery

Maintenance:
- Regular security updates
- Database optimization
- Log archival
- Backup verification
- Performance monitoring

Contact:
Email: support@finbroker.com
Slack: #finbroker-dev
GitHub: finbroker/finbroker-api
*/


// ============================================================================
// END OF INTEGRATION GUIDE
// ============================================================================
