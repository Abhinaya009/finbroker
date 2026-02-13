# FinBroker Admin Frontend - API Integration Guide

This guide outlines all API endpoints needed to connect the Admin Frontend to the backend server.

## Base URL Configuration

Set the base API URL in your environment variables:
```
REACT_APP_API_BASE_URL=http://localhost:3000/api
```

---

## Authentication APIs

### 1. Admin Login
**Endpoint:** `POST /api/auth/login`

**Purpose:** Authenticate admin user with credentials

**Request Body:**
```json
{
  "adminId": "admin",
  "password": "admin123"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "authToken": "jwt-token-string",
  "adminId": "admin",
  "adminName": "Administrator",
  "email": "admin@finbroker.com",
  "role": "superadmin"
}
```

**Location in Code:** `src/pages/Login.jsx` (currently hardcoded)

---

### 2. Admin Logout
**Endpoint:** `POST /api/auth/logout`

**Purpose:** Logout admin user and invalidate session

**Headers Required:**
```
Authorization: Bearer {authToken}
Content-Type: application/json
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

**Location in Code:** `src/services/auth.js` (structure exists)

---

### 3. Change Password
**Endpoint:** `PUT /api/admin/change-password`

**Purpose:** Update admin user password

**Headers Required:**
```
Authorization: Bearer {authToken}
Content-Type: application/json
```

**Request Body:**
```json
{
  "adminId": "admin",
  "currentPassword": "admin123",
  "newPassword": "newpassword123"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

**Location in Code:** `src/pages/Profile.jsx`

---

## Dashboard APIs

### 1. Dashboard Metrics
**Endpoint:** `GET /api/dashboard/metrics`

**Purpose:** Fetch platform metrics for stat cards

**Headers Required:**
```
Authorization: Bearer {authToken}
```

**Query Parameters:**
- `period` (optional): `today`, `week`, `month`, `year` (default: `month`)

**Expected Response:**
```json
[
  {
    "title": "Onboarded Banks",
    "value": "18",
    "icon": "🏦",
    "color": "indigo",
    "trend": {
      "value": 2,
      "isPositive": true
    }
  },
  {
    "title": "Total Users",
    "value": "54.2K",
    "icon": "👥",
    "color": "blue",
    "trend": {
      "value": 8.5,
      "isPositive": true
    }
  },
  {
    "title": "Active Services",
    "value": "287",
    "icon": "⚙️",
    "color": "emerald",
    "trend": {
      "value": 12,
      "isPositive": true
    }
  },
  {
    "title": "Pending Applications",
    "value": "24",
    "icon": "📋",
    "color": "amber",
    "trend": {
      "value": 3,
      "isPositive": false
    }
  }
]
```

**Location in Code:** `src/pages/AdminDashboard.jsx`

---

### 2. User Growth Data
**Endpoint:** `GET /api/dashboard/user-growth`

**Purpose:** Fetch user growth trends for chart visualization

**Headers Required:**
```
Authorization: Bearer {authToken}
```

**Query Parameters:**
- `period` (optional): `month`, `quarter`, `year` (default: `month`)

**Expected Response:**
```json
[
  {
    "month": "January",
    "users": 4200,
    "newUsers": 320,
    "services": 180,
    "complaints": 5,
    "growth": 8.5
  },
  {
    "month": "February",
    "users": 4890,
    "newUsers": 690,
    "services": 205,
    "complaints": 8,
    "growth": 16.4
  }
]
```

**Location in Code:** `src/data/dummyData.js` (USER_GROWTH_DATA)

---

### 3. Ecosystem Distribution
**Endpoint:** `GET /api/dashboard/ecosystem`

**Purpose:** Fetch service ecosystem distribution by category

**Headers Required:**
```
Authorization: Bearer {authToken}
```

**Expected Response:**
```json
[
  {
    "category": "Loans",
    "percentage": 35
  },
  {
    "category": "Investments",
    "percentage": 25
  },
  {
    "category": "Insurance",
    "percentage": 20
  },
  {
    "category": "Cards",
    "percentage": 15
  },
  {
    "category": "Savings",
    "percentage": 5
  }
]
```

**Location in Code:** `src/data/dummyData.js` (ECOSYSTEM_DATA)

---

### 4. Bank Adoption Rates
**Endpoint:** `GET /api/dashboard/bank-adoption`

**Purpose:** Fetch bank adoption rates across the platform

**Headers Required:**
```
Authorization: Bearer {authToken}
```

**Expected Response:**
```json
[
  {
    "bankName": "SBI",
    "adoptionRate": 78
  },
  {
    "bankName": "HDFC",
    "adoptionRate": 72
  },
  {
    "bankName": "ICICI",
    "adoptionRate": 85
  },
  {
    "bankName": "Axis",
    "adoptionRate": 68
  }
]
```

**Location in Code:** `src/data/dummyData.js` (BANK_ADOPTION)

---

### 5. CIBIL Score Distribution
**Endpoint:** `GET /api/dashboard/cibil-distribution`

**Purpose:** Fetch CIBIL score distribution data

**Headers Required:**
```
Authorization: Bearer {authToken}
```

**Expected Response:**
```json
[
  {
    "range": "300-400",
    "users": 2100,
    "percentage": 12
  },
  {
    "range": "400-500",
    "users": 3850,
    "percentage": 22
  },
  {
    "range": "500-600",
    "users": 5420,
    "percentage": 31
  },
  {
    "range": "600-700",
    "users": 4100,
    "percentage": 23
  },
  {
    "range": "700-900",
    "users": 1530,
    "percentage": 12
  }
]
```

**Location in Code:** `src/data/dummyData.js` (CIBIL_DISTRIBUTION)

---

## Banks Management APIs

### 1. Fetch Onboarded Banks Hierarchy
**Endpoint:** `GET /api/banks/hierarchy`

**Purpose:** Fetch all onboarded banks with their complete product hierarchy

**Headers Required:**
```
Authorization: Bearer {authToken}
```

**Query Parameters:**
- `bankId` (optional): Filter by specific bank ID
- `status` (optional): `active`, `inactive`
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)

**Expected Response:**
```json
[
  {
    "id": "bank-001",
    "name": "SBI (State Bank of India)",
    "code": "SBI",
    "logo": "🏛️",
    "status": "active",
    "joinDate": "2023-01-15",
    "totalUsers": 4520,
    "totalServices": 18,
    "monthlyGrowth": 8.5,
    "categories": [
      {
        "id": "cat-001-loans",
        "name": "Loans",
        "icon": "💰",
        "description": "Various loan products",
        "subCategories": [
          {
            "id": "subcat-001-personal",
            "name": "Personal Loan",
            "description": "Unsecured personal loans",
            "services": [
              {
                "id": "svc-001-personal-basic",
                "name": "Basic Personal Loan",
                "status": "active",
                "users": 420,
                "interestRate": "9.5%",
                "maxAmount": "₹2,00,000",
                "minCibil": 700,
                "onboardingDate": "2023-01-20"
              }
            ]
          }
        ]
      }
    ]
  }
]
```

**Location in Code:** `src/data/banksHierarchy.js`, `src/pages/OnboardedBanks.jsx`

---

### 2. Discontinue Service
**Endpoint:** `PUT /api/banks/{bankId}/services/{serviceId}/discontinue`

**Purpose:** Discontinue a service offered by a bank

**Headers Required:**
```
Authorization: Bearer {authToken}
Content-Type: application/json
```

**Request Body:**
```json
{
  "reason": "Service no longer available",
  "discontinueDate": "2024-02-11T00:00:00Z",
  "discontinuedBy": "admin"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Service discontinued successfully",
  "serviceId": "svc-001-personal-basic",
  "discontinueDate": "2024-02-11"
}
```

**Location in Code:** `src/pages/OnboardedBanks.jsx`, `src/pages/Management.jsx`

---

## Applications Management APIs

### 1. Fetch Bank Applications
**Endpoint:** `GET /api/applications/banks`

**Purpose:** Fetch all bank onboarding applications

**Headers Required:**
```
Authorization: Bearer {authToken}
```

**Query Parameters:**
- `status` (optional): `pending`, `approved`, `rejected`
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `sortBy` (optional): `date`, `status` (default: `date`)

**Expected Response:**
```json
[
  {
    "id": "BANK_APP_001",
    "bankName": "Punjab National Bank",
    "licenseNumber": "LIC-PNB-2024-001",
    "registrationNumber": "REG-PNB-2024-001",
    "email": "onboard@pnbindia.com",
    "phone": "+91-9876543210",
    "address": "Central Office, New Delhi",
    "city": "New Delhi",
    "state": "Delhi",
    "pincode": "110001",
    "status": "pending",
    "submissionDate": "2024-02-01",
    "approvalDate": null,
    "rejectionDate": null,
    "rejectionReason": null,
    "contactPerson": "Rajesh Kumar",
    "appliedDate": "2024-02-01",
    "createdDate": "2024-02-01"
  }
]
```

**Location in Code:** `src/data/dummyData.js` (BANK_APPLICATIONS_DATA), `src/pages/Applications.jsx`

---

### 2. Fetch KYC Applications
**Endpoint:** `GET /api/applications/kyc`

**Purpose:** Fetch all user KYC applications

**Headers Required:**
```
Authorization: Bearer {authToken}
```

**Query Parameters:**
- `status` (optional): `pending`, `approved`, `rejected`
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `cibilScore` (optional): Filter by CIBIL score range

**Expected Response:**
```json
[
  {
    "id": "KYC_APP_001",
    "userId": "USR001",
    "userName": "Neha Sharma",
    "email": "neha.sharma@email.com",
    "phone": "9876543210",
    "panNumber": "AAAPA1234A",
    "aadharNumber": "XXXX XXXX 1234",
    "cibilScore": 780,
    "monthlyIncome": "₹75,000",
    "documentStatus": "verified",
    "bankName": "HDFC Bank",
    "appliedDate": "2024-02-03",
    "status": "pending",
    "submissionDate": "2024-02-03",
    "approvalDate": null,
    "rejectionDate": null,
    "rejectionReason": null
  }
]
```

**Location in Code:** `src/data/dummyData.js` (USER_KYC_APPLICATIONS_DATA), `src/pages/Applications.jsx`

---

### 3. Approve Bank Application
**Endpoint:** `PUT /api/applications/bank/{applicationId}/approve`

**Purpose:** Approve a bank onboarding application

**Headers Required:**
```
Authorization: Bearer {authToken}
Content-Type: application/json
```

**Request Body:**
```json
{
  "approvedBy": "admin",
  "approvalNotes": "Documentation verified and approved",
  "activationDate": "2024-02-15"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Bank application approved successfully",
  "applicationId": "BANK_APP_001",
  "approvalDate": "2024-02-11",
  "bankId": "bank-009"
}
```

**Location in Code:** `src/pages/Applications.jsx`

---

### 4. Reject Bank Application
**Endpoint:** `PUT /api/applications/bank/{applicationId}/reject`

**Purpose:** Reject a bank onboarding application

**Headers Required:**
```
Authorization: Bearer {authToken}
Content-Type: application/json
```

**Request Body:**
```json
{
  "reason": "Insufficient documentation",
  "rejectionNotes": "Please resubmit with all required documents",
  "rejectedBy": "admin"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Bank application rejected",
  "applicationId": "BANK_APP_001",
  "rejectionDate": "2024-02-11"
}
```

**Location in Code:** `src/pages/Applications.jsx`

---

### 5. Approve KYC Application
**Endpoint:** `PUT /api/applications/kyc/{applicationId}/approve`

**Purpose:** Approve a user KYC application

**Headers Required:**
```
Authorization: Bearer {authToken}
Content-Type: application/json
```

**Request Body:**
```json
{
  "approvedBy": "admin",
  "approvalNotes": "All documents verified",
  "approvalDate": "2024-02-11"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "KYC application approved",
  "applicationId": "KYC_APP_001",
  "approvalDate": "2024-02-11",
  "userId": "USR001"
}
```

**Location in Code:** `src/pages/Applications.jsx`

---

### 6. Reject KYC Application
**Endpoint:** `PUT /api/applications/kyc/{applicationId}/reject`

**Purpose:** Reject a user KYC application

**Headers Required:**
```
Authorization: Bearer {authToken}
Content-Type: application/json
```

**Request Body:**
```json
{
  "reason": "CIBIL score below minimum threshold",
  "rejectionNotes": "Current CIBIL score is below acceptable range",
  "rejectedBy": "admin"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "KYC application rejected",
  "applicationId": "KYC_APP_001",
  "rejectionDate": "2024-02-11"
}
```

**Location in Code:** `src/pages/Applications.jsx`

---

## Service Management APIs

### 1. Fetch All Services
**Endpoint:** `GET /api/services`

**Purpose:** Fetch all services across all banks

**Headers Required:**
```
Authorization: Bearer {authToken}
```

**Query Parameters:**
- `bankId` (optional): Filter by bank
- `type` (optional): Filter by service type (loans, investments, cards, etc.)
- `status` (optional): `active`, `inactive`
- `page` (optional): Page number
- `limit` (optional): Items per page

**Expected Response:**
```json
[
  {
    "id": "svc-001",
    "name": "Personal Loan",
    "type": "loans",
    "bankId": "bank-001",
    "bankName": "SBI",
    "adoptionCount": 420,
    "interestRate": 9.5,
    "status": "active",
    "createdDate": "2024-01-20",
    "minCibil": 600,
    "maxCibil": 900
  }
]
```

**Location in Code:** `src/data/dummyData.js` (SERVICES_DATA)

---

### 2. Update Service Status
**Endpoint:** `PUT /api/banks/{bankId}/services/{serviceId}/status`

**Purpose:** Enable or disable a service

**Headers Required:**
```
Authorization: Bearer {authToken}
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "active",
  "updatedBy": "admin"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Service status updated",
  "serviceId": "svc-001",
  "status": "active"
}
```

**Location in Code:** `src/pages/Management.jsx`

---

## Error Handling

All API endpoints should return appropriate HTTP status codes:

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request parameters
- `401 Unauthorized` - Missing or invalid authentication token
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

Error Response Format:
```json
{
  "success": false,
  "message": "Error description",
  "error": {
    "code": "ERROR_CODE",
    "details": "Additional error details"
  }
}
```

---

## Authentication Flow

1. User logs in with AdminID and Password → calls `/api/auth/login`
2. Backend returns JWT token
3. Frontend stores token in `localStorage.authToken`
4. All subsequent requests include token in Authorization header:
   ```
   Authorization: Bearer {authToken}
   ```
5. On logout → calls `/api/auth/logout` and clears token from localStorage

---

## Implementation Steps

1. **Update Services Layer** (`src/services/api.js`):
   - Replace mock setTimeout promises with actual fetch calls
   - Add proper error handling
   - Use environment variable BASE_URL

2. **Update Page Components**:
   - Add useEffect hooks to fetch data from API
   - Implement loading and error states
   - Use state management (useState) to store fetched data

3. **Update Data Files**:
   - Keep dummyData.js as fallback for development
   - Add conditional logic: use API if available, fall back to mock data

4. **Add Environment Configuration**:
   - Create `.env` file with API base URL
   - Handle different environments (dev, staging, production)

5. **Testing**:
   - Test all API calls with backend server
   - Verify error handling and edge cases
   - Test token refresh/expiration logic

---

## Notes

- All timestamps should be in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ)
- All currency amounts should include currency code (₹ for INR)
- Pagination recommended for large datasets
- Consider implementing request caching strategies
- Add request/response logging for debugging
- Implement proper loading states during API calls
- Handle network timeouts gracefully
