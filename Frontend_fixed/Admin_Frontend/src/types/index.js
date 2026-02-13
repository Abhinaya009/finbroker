/**
 * Type definitions for Admin Dashboard
 * This file serves as documentation for data structures used across the app
 */

/**
 * @typedef {Object} StatCardData
 * @property {string} title - Card title
 * @property {string|number} value - Main metric value
 * @property {string} icon - Icon component
 * @property {string} color - Background color class
 * @property {Object} [trend] - Trend data
 * @property {number} trend.value - Percentage change
 * @property {boolean} trend.isPositive - Direction of trend
 */

/**
 * @typedef {Object} Bank
 * @property {number} id - Bank ID
 * @property {string} name - Bank name
 * @property {string} code - Bank code
 * @property {string} logo - Logo URL
 * @property {string} status - onboarded|pending|active|inactive
 * @property {number} userCount - Number of users
 * @property {number} serviceCount - Number of services
 * @property {number} complaintCount - Unresolved complaints
 * @property {string} joinDate - Date joined
 */

/**
 * @typedef {Object} Service
 * @property {number} id - Service ID
 * @property {string} name - Service name
 * @property {string} type - loans|cards|savings|fd
 * @property {number} bankId - Associated bank ID
 * @property {string} bankName - Associated bank name
 * @property {number} adoptionCount - Users who adopted
 * @property {number} interestRate - Interest rate percentage
 * @property {string} status - active|inactive|draft
 * @property {string} createdDate - Date created
 */

/**
 * @typedef {Object} User
 * @property {number} id - User ID
 * @property {string} name - User name
 * @property {string} email - Email address
 * @property {string} phone - Phone number
 * @property {number} cibilScore - CIBIL score
 * @property {number} activeServices - Count of active services
 * @property {string} status - active|inactive|suspended
 * @property {string} joinDate - Date joined
 */

/**
 * @typedef {Object} Complaint
 * @property {number} id - Complaint ID
 * @property {string} userId - User ID
 * @property {string} userName - User name
 * @property {string} bankName - Bank name
 * @property {string} subject - Complaint subject
 * @property {string} status - open|in_progress|resolved
 * @property {string} severity - low|medium|high|critical
 * @property {string} createdDate - Date created
 * @property {string} [resolvedDate] - Date resolved (if applicable)
 */

/**
 * @typedef {Object} Activity
 * @property {string} id - Activity ID
 * @property {string} bank - Bank name
 * @property {string} action - Action description
 * @property {string} type - service_published|complaint_resolved|user_onboarded|rate_update
 * @property {string} time - Relative time (2 mins ago, 1 hour ago, etc.)
 * @property {string} color - Background color class
 */

/**
 * @typedef {Object} ChartData
 * @property {string} name - Data point name
 * @property {number} value - Data point value
 * @property {string} [color] - Color for visualization
 */

export {};
