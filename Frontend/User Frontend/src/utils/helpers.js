/**
 * Mock Password Hashing Utility
 * 
 * ⚠️ TEMPORARY - For Frontend Demo Only
 * 
 * This module demonstrates secure password handling patterns.
 * In production:
 * - Passwords will NEVER be hashed on the frontend
 * - Frontend will send plaintext password over HTTPS to backend
 * - Backend (SQL + Node/Python) will hash using bcrypt/Argon2
 * - Only hashes are stored in database
 * 
 * Current Implementation:
 * - Uses SHA-256 for mock demonstration only
 * - Passwords are hashed but NEVER stored plaintext
 * - Comparison is done via hash matching
 * 
 * Future Integration:
 * - Remove all hashing logic from frontend
 * - Backend will handle all password security
 * - Frontend sends: { email, password } → Backend returns: { token, user }
 * - No UI or component changes needed during migration
 */

/**
 * Mock SHA-256 Hash Function
 * ⚠️ This is NOT cryptographically secure - for DEMO ONLY
 * Real backend will use bcrypt, Argon2, or PBKDF2
 */
const mockSHA256 = (str) => {
  // This is a simple hash simulation for demo purposes
  // NOT suitable for production - just enough to demonstrate the pattern
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  // Convert to hex string (padded to match format)
  const hex = (Math.abs(hash) >>> 0).toString(16);
  return hex.padStart(64, '0');
};

/**
 * Hash a password (Frontend Mock Only)
 * @param {string} plainPassword - The plaintext password
 * @returns {string} - The hashed password
 * 
 * FUTURE: Remove this function entirely - backend will handle hashing
 */
export const hashPassword = (plainPassword) => {
  // Simulate proper password hashing pattern
  // In real backend: bcrypt.hash(password, 10)
  return mockSHA256(plainPassword);
};

// ✅ DEMO USER CREDENTIALS (Temporary - Will be removed when backend APIs are live)
// These are ONLY for testing the frontend flow with a mock database
const DEMO_USERS = [
  {
    id: 'user_1',
    email: 'user1@finbroker.com',
    name: 'John Doe',
    fullName: 'John Doe',
    phone: '+91 9876543210',
    gender: 'Male',
    occupation: 'Relationship Manager',
    income: 950000,
    interests: ['Loans', 'Credit Cards', 'Savings'],
    kycStatus: 'VERIFIED',
    kyc_status: 'VERIFIED',
    kycImageUrl: '',
    cibilScore: 782,
    existingLoans: 2,
    monthlyEMI: 14500,
    salary: 950000,
    pendingComplaints: 1,
    // Plain password (for reference): Fin@1234
    passwordHash: hashPassword('Fin@1234'),
  },
  {
    id: 'user_2',
    email: 'user2@finbroker.com',
    name: 'Sarah Johnson',
    fullName: 'Sarah Johnson',
    phone: '+91 9123456789',
    gender: 'Female',
    occupation: 'Senior Analyst',
    income: 1120000,
    interests: ['Insurance', 'Mutual Funds'],
    kycStatus: 'PENDING',
    kyc_status: 'PENDING',
    kycImageUrl: '',
    cibilScore: 768,
    existingLoans: 1,
    monthlyEMI: 9800,
    salary: 1120000,
    pendingComplaints: 0,
    // Plain password (for reference): Bank@5678
    passwordHash: hashPassword('Bank@5678'),
  },
  {
    id: 'user_3',
    email: 'demo@finbroker.com',
    name: 'Demo User',
    fullName: 'Demo User',
    phone: '+91 9999999999',
    gender: 'Male',
    occupation: 'Consultant',
    income: 780000,
    interests: ['Gold', 'Real Estate'],
    kycStatus: 'PENDING',
    kyc_status: 'PENDING',
    kycImageUrl: '',
    cibilScore: 735,
    existingLoans: 0,
    monthlyEMI: 0,
    salary: 780000,
    pendingComplaints: 2,
    // Plain password (for reference): Demo@2025
    passwordHash: hashPassword('Demo@2025'),
  },
];

/**
 * Verify password against hash (Frontend Mock Only)
 * @param {string} plainPassword - User-entered plaintext password
 * @param {string} storedHash - Stored password hash
 * @returns {boolean} - True if password matches hash
 * 
 * FUTURE: Backend will do: bcrypt.compare(password, hash)
 */
export const verifyPassword = (plainPassword, storedHash) => {
  const enteredHash = hashPassword(plainPassword);
  return enteredHash === storedHash;
};

/**
 * Get demo user for testing purposes
 * @param {string} email - User email
 * @param {string} password - User password (plain)
 * @returns {Object|null} - User object if credentials match, null otherwise
 * 
 * FUTURE: Backend will handle via API endpoint: POST /auth/login
 */
export const authenticateMockUser = (email, password) => {
  // Validate inputs
  if (!email || !password) {
    return null;
  }

  // Find user by email
  const user = DEMO_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
  
  if (!user) {
    // Don't reveal if email exists (security best practice)
    return null;
  }

  // Verify password
  if (verifyPassword(password, user.passwordHash)) {
    // Return user WITHOUT password hash
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }

  // Password mismatch
  return null;
};

/**
 * Register a new demo user (Frontend Mock Only)
 * @param {Object} userData - User data { fullName, email, phone, gender, password, passwordConfirm }
 * @returns {Object} - { success: boolean, user: Object|null, error: string|null }
 * 
 * FUTURE: Backend will handle via API endpoint: POST /auth/register
 */
export const registerMockUser = (userData) => {
  const { fullName, email, phone, gender, password, passwordConfirm } = userData;

  // Validate required fields
  if (!fullName || !email || !phone || !gender || !password || !passwordConfirm) {
    return {
      success: false,
      user: null,
      error: 'All fields are required',
    };
  }

  // Check if email already exists
  if (DEMO_USERS.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return {
      success: false,
      user: null,
      error: 'Email already registered. Please use a different email.',
    };
  }

  // Passwords match?
  if (password !== passwordConfirm) {
    return {
      success: false,
      user: null,
      error: 'Passwords do not match',
    };
  }

  // Create new demo user
  const newUser = {
    id: `user_${DEMO_USERS.length + 1}`,
    name: fullName,
    fullName,
    email,
    phone,
    gender,
    occupation: '',
    income: 0,
    interests: [],
    kycStatus: 'PENDING',
    kyc_status: 'PENDING',
    kycImageUrl: '',
    cibilScore: 720,
    existingLoans: 0,
    monthlyEMI: 0,
    salary: 0,
    pendingComplaints: 0,
    passwordHash: hashPassword(password),
  };

  // Add to demo users (frontend only - not persisted)
  DEMO_USERS.push(newUser);

  // Return user without password
  const { passwordHash, ...safeUser } = newUser;
  return {
    success: true,
    user: safeUser,
    error: null,
  };
};

/**
 * Get all demo users (for development/testing only)
 * REMOVE in production
 */
export const getDemoUsers = () => {
  return DEMO_USERS.map(({ passwordHash, ...user }) => ({
    ...user,
    passwordPlain: {
      'Fin@1234': 'user1@finbroker.com',
      'Bank@5678': 'user2@finbroker.com',
      'Demo@2025': 'demo@finbroker.com',
    },
  }));
};

export default {
  hashPassword,
  verifyPassword,
  authenticateMockUser,
  registerMockUser,
  getDemoUsers,
};
