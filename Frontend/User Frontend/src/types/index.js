/**
 * FinBroker Type Definitions
 * All data structures for the application
 */

/**
 * @typedef {Object} User
 * @property {string} id - Unique user identifier
 * @property {string} email - User email address
 * @property {string} name - Full name of the user
 * @property {string} phone - Contact number
 * @property {string} role - User role (USER, BANK, ADMIN)
 * @property {number} cibilScore - CIBIL credit score
 * @property {string} creditHealth - Credit health status
 * @property {number} existingLoans - Number of active loans
 * @property {number} monthlyEMI - Monthly EMI amount
 * @property {number} pendingComplaints - Count of pending complaints
 * @property {string} kyc_status - KYC verification status
 * @property {string} profileImage - Profile photo URL
 * @property {string} createdAt - Account creation date
 */

/**
 * @typedef {Object} BankService
 * @property {string} id - Unique service identifier
 * @property {string} bankId - Associated bank ID
 * @property {string} bankName - Bank name
 * @property {string} name - Service name
 * @property {string} type - Service type (LOAN, CREDIT_CARD, ACCOUNT, etc.)
 * @property {number} interestRate - Interest rate percentage
 * @property {number} tenureMonths - Loan tenure in months
 * @property {number} minCIBIL - Minimum CIBIL score required
 * @property {number} maxCIBIL - Maximum CIBIL score required
 * @property {string} status - Service status (ACTIVE, INACTIVE)
 * @property {number} usersApplied - Number of users who applied
 * @property {string} description - Service description
 * @property {string[]} eligibilityRules - Eligibility conditions
 */

/**
 * @typedef {Object} Bank
 * @property {string} id - Unique bank identifier
 * @property {string} name - Bank name
 * @property {string} email - Bank contact email
 * @property {string} phone - Bank contact number
 * @property {string} logo - Bank logo URL
 * @property {number} serviceCount - Total active services
 * @property {number} userCount - Total registered users
 * @property {number} complaintsPending - Unresolved complaints
 * @property {string} status - Bank status (ACTIVE, INACTIVE)
 */

/**
 * @typedef {Object} Complaint
 * @property {string} id - Unique complaint identifier
 * @property {string} userId - Complainant user ID
 * @property {string} bankId - Associated bank ID
 * @property {string} serviceId - Associated service ID
 * @property {string} title - Complaint title
 * @property {string} description - Detailed complaint description
 * @property {string} status - Status (OPEN, IN_PROGRESS, RESOLVED)
 * @property {number} priority - Priority level (1-5)
 * @property {string} createdAt - Complaint creation date
 * @property {string} updatedAt - Last update date
 * @property {string} resolution - Resolution details if resolved
 */

/**
 * @typedef {Object} CIBILRecord
 * @property {string} month - Month label
 * @property {number} score - CIBIL score for that month
 * @property {string} date - ISO date string
 */

/**
 * @typedef {Object} Recommendation
 * @property {string} id - Unique recommendation identifier
 * @property {BankService} service - Recommended service
 * @property {string} reason - Reason for recommendation
 * @property {number} score - Recommendation score (0-100)
 * @property {string} aiExplanation - AI-generated explanation
 */

/**
 * @typedef {Object} UserApplication
 * @property {string} id - Application unique identifier
 * @property {string} userId - User ID
 * @property {string} serviceId - Service ID
 * @property {string} bankId - Bank ID
 * @property {string} status - Application status (PENDING, APPROVED, REJECTED)
 * @property {string} appliedAt - Application date
 * @property {string} approvedAt - Approval date
 * @property {string} estimatedAmount - Loan/credit amount
 */

// Empty export for module compatibility
export {};
