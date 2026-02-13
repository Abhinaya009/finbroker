/**
 * Complete Banks Hierarchy Data
 * Structure: Bank → Categories → SubCategories → Services
 * This file contains all onboarded banks with their product offerings
 */

// TODO: REPLACE WITH API CALL
// GET /api/banks/hierarchy
// Purpose: Fetch complete banks hierarchy with all categories, subcategories, and services
// Query Parameters: (optional) bankId, categoryId, page, limit
// Expected Response: Array<{
//   id: string,
//   name: string,
//   code: string,
//   logo: string,
//   status: 'active' | 'inactive',
//   joinDate: string,
//   totalUsers: number,
//   totalServices: number,
//   monthlyGrowth: number,
//   categories: Array<{
//     id: string,
//     name: string,
//     icon: string,
//     description: string,
//     subCategories: Array<{
//       id: string,
//       name: string,
//       description: string,
//       services: Array<{
//         id: string,
//         name: string,
//         status: 'active' | 'inactive',
//         users: number,
//         interestRate?: string,
//         maxLimit?: string,
//         maxAmount?: string,
//         minCibil?: number,
//         minIncome?: string,
//         onboardingDate: string
//       }>
//     }>
//   }>
// }>
//
// Sample Hook for fetching banks hierarchy (commented out):
// useEffect(() => {
//   const fetchBanksHierarchy = async () => {
//     try {
//       const response = await fetch('/api/banks/hierarchy', {
//         headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
//       });
//       const data = await response.json();
//       setBanksData(data);
//     } catch (error) {
//       console.error('Failed to fetch banks hierarchy:', error);
//     }
//   };
//   fetchBanksHierarchy();
// }, []);

export const BANKS_HIERARCHY = [
  {
    id: 'bank-001',
    name: 'SBI (State Bank of India)',
    code: 'SBI',
    logo: '🏛️',
    status: 'active',
    joinDate: '2023-01-15',
    totalUsers: 4520,
    totalServices: 18,
    monthlyGrowth: 8.5,
    categories: [
      {
        id: 'cat-001-loans',
        name: 'Loans',
        icon: '💰',
        description: 'Various loan products',
        subCategories: [
          {
            id: 'subcat-001-personal',
            name: 'Personal Loan',
            description: 'Unsecured personal loans',
            services: [
              {
                id: 'svc-001-personal-basic',
                name: 'Basic Personal Loan',
                status: 'active',
                users: 420,
                interestRate: '9.5%',
                maxAmount: '₹2,00,000',
                minCibil: 700,
                onboardingDate: '2023-01-20',
              },
              {
                id: 'svc-001-personal-premium',
                name: 'Premium Personal Loan',
                status: 'active',
                users: 380,
                interestRate: '8.5%',
                maxAmount: '₹5,00,000',
                minCibil: 750,
                onboardingDate: '2023-02-10',
              },
            ],
          },
          {
            id: 'subcat-001-home',
            name: 'Home Loan',
            description: 'Mortgages and home financing',
            services: [
              {
                id: 'svc-001-home-standard',
                name: 'Standard Home Loan',
                status: 'active',
                users: 280,
                interestRate: '6.8%',
                maxAmount: '₹50,00,000',
                minCibil: 720,
                onboardingDate: '2023-01-25',
              },
              {
                id: 'svc-001-home-priority',
                name: 'Priority Home Loan',
                status: 'active',
                users: 190,
                interestRate: '6.2%',
                maxAmount: '₹1,00,00,000',
                minCibil: 760,
                onboardingDate: '2023-03-15',
              },
            ],
          },
          {
            id: 'subcat-001-auto',
            name: 'Auto Loan',
            description: 'Vehicle financing',
            services: [
              {
                id: 'svc-001-auto-twowheel',
                name: 'Two Wheeler Loan',
                status: 'active',
                users: 210,
                interestRate: '10.5%',
                maxAmount: '₹3,00,000',
                minCibil: 680,
                onboardingDate: '2023-02-01',
              },
              {
                id: 'svc-001-auto-fourwheel',
                name: 'Four Wheeler Loan',
                status: 'active',
                users: 160,
                interestRate: '9.2%',
                maxAmount: '₹20,00,000',
                minCibil: 700,
                onboardingDate: '2023-02-05',
              },
            ],
          },
        ],
      },
      {
        id: 'cat-001-cards',
        name: 'Credit Cards',
        icon: '💳',
        description: 'Credit card products',
        subCategories: [
          {
            id: 'subcat-001-silver',
            name: 'Silver Card',
            description: 'Entry-level credit card',
            services: [
              {
                id: 'svc-001-silver-standard',
                name: 'Silver Card - Standard',
                status: 'active',
                users: 1250,
                interestRate: '15.0%',
                maxLimit: '₹1,00,000',
                minIncome: '₹2,50,000',
                onboardingDate: '2023-01-10',
              },
            ],
          },
          {
            id: 'subcat-001-gold',
            name: 'Gold Card',
            description: 'Premium credit card',
            services: [
              {
                id: 'svc-001-gold-standard',
                name: 'Gold Card - Standard',
                status: 'active',
                users: 680,
                interestRate: '14.5%',
                maxLimit: '₹5,00,000',
                minIncome: '₹5,00,000',
                onboardingDate: '2023-01-12',
              },
              {
                id: 'svc-001-gold-business',
                name: 'Gold Card - Business',
                status: 'active',
                users: 240,
                interestRate: '14.0%',
                maxLimit: '₹10,00,000',
                minIncome: '₹10,00,000',
                onboardingDate: '2023-02-20',
              },
            ],
          },
          {
            id: 'subcat-001-platinum',
            name: 'Platinum Card',
            description: 'Premium exclusive card',
            services: [
              {
                id: 'svc-001-platinum-standard',
                name: 'Platinum Card - Premium',
                status: 'active',
                users: 320,
                interestRate: '13.5%',
                maxLimit: '₹20,00,000',
                minIncome: '₹15,00,000',
                onboardingDate: '2023-01-15',
              },
            ],
          },
        ],
      },
      {
        id: 'cat-001-savings',
        name: 'Savings',
        icon: '🏦',
        description: 'Savings and deposit products',
        subCategories: [
          {
            id: 'subcat-001-savings-account',
            name: 'Savings Account',
            description: 'Regular savings accounts',
            services: [
              {
                id: 'svc-001-savings-regular',
                name: 'Regular Savings Account',
                status: 'active',
                users: 2800,
                interestRate: '2.5%',
                minBalance: '₹0',
                onboardingDate: '2023-01-01',
              },
            ],
          },
          {
            id: 'subcat-001-fd',
            name: 'Fixed Deposit',
            description: 'Time deposits',
            services: [
              {
                id: 'svc-001-fd-regular',
                name: 'Regular Fixed Deposit',
                status: 'active',
                users: 1200,
                interestRate: '6.0%',
                minAmount: '₹5,000',
                maxDuration: '10 years',
                onboardingDate: '2023-01-05',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'bank-002',
    name: 'HDFC Bank',
    code: 'HDFC',
    logo: '🏢',
    status: 'active',
    joinDate: '2023-02-10',
    totalUsers: 3840,
    totalServices: 16,
    monthlyGrowth: 7.2,
    categories: [
      {
        id: 'cat-002-loans',
        name: 'Loans',
        icon: '💰',
        description: 'Various loan products',
        subCategories: [
          {
            id: 'subcat-002-personal',
            name: 'Personal Loan',
            description: 'Unsecured personal loans',
            services: [
              {
                id: 'svc-002-personal-basic',
                name: 'HyperLoan',
                status: 'active',
                users: 580,
                interestRate: '9.0%',
                maxAmount: '₹2,50,000',
                minCibil: 710,
                onboardingDate: '2023-02-15',
              },
            ],
          },
          {
            id: 'subcat-002-home',
            name: 'Home Loan',
            description: 'Mortgages and home financing',
            services: [
              {
                id: 'svc-002-home-standard',
                name: 'Home Loan',
                status: 'active',
                users: 340,
                interestRate: '6.5%',
                maxAmount: '₹75,00,000',
                minCibil: 725,
                onboardingDate: '2023-02-20',
              },
            ],
          },
        ],
      },
      {
        id: 'cat-002-cards',
        name: 'Credit Cards',
        icon: '💳',
        description: 'Credit card products',
        subCategories: [
          {
            id: 'subcat-002-silver',
            name: 'Silver Card',
            description: 'Entry-level credit card',
            services: [
              {
                id: 'svc-002-silver-standard',
                name: 'Silver Card',
                status: 'active',
                users: 950,
                interestRate: '15.5%',
                maxLimit: '₹1,50,000',
                minIncome: '₹2,00,000',
                onboardingDate: '2023-02-12',
              },
            ],
          },
          {
            id: 'subcat-002-gold',
            name: 'Gold Card',
            description: 'Premium credit card',
            services: [
              {
                id: 'svc-002-gold-standard',
                name: 'Regalia Gold',
                status: 'active',
                users: 580,
                interestRate: '14.0%',
                maxLimit: '₹7,50,000',
                minIncome: '₹6,00,000',
                onboardingDate: '2023-02-14',
              },
            ],
          },
        ],
      },
      {
        id: 'cat-002-investments',
        name: 'Investments',
        icon: '📈',
        description: 'Investment products',
        subCategories: [
          {
            id: 'subcat-002-mutual-funds',
            name: 'Mutual Funds',
            description: 'Managed fund investments',
            services: [
              {
                id: 'svc-002-mf-equity',
                name: 'Equity Mutual Funds',
                status: 'active',
                users: 420,
                minInvestment: '₹500',
                onboardingDate: '2023-03-01',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'bank-003',
    name: 'ICICI Bank',
    code: 'ICICI',
    logo: '🏪',
    status: 'active',
    joinDate: '2023-03-05',
    totalUsers: 3120,
    totalServices: 14,
    monthlyGrowth: 6.8,
    categories: [
      {
        id: 'cat-003-loans',
        name: 'Loans',
        icon: '💰',
        description: 'Various loan products',
        subCategories: [
          {
            id: 'subcat-003-personal',
            name: 'Personal Loan',
            description: 'Unsecured personal loans',
            services: [
              {
                id: 'svc-003-personal-basic',
                name: 'iLoan',
                status: 'active',
                users: 450,
                interestRate: '9.5%',
                maxAmount: '₹2,00,000',
                minCibil: 705,
                onboardingDate: '2023-03-10',
              },
            ],
          },
          {
            id: 'subcat-003-auto',
            name: 'Auto Loan',
            description: 'Vehicle financing',
            services: [
              {
                id: 'svc-003-auto-fourwheel',
                name: 'Auto Loan',
                status: 'active',
                users: 280,
                interestRate: '8.5%',
                maxAmount: '₹25,00,000',
                minCibil: 710,
                onboardingDate: '2023-03-12',
              },
            ],
          },
        ],
      },
      {
        id: 'cat-003-cards',
        name: 'Credit Cards',
        icon: '💳',
        description: 'Credit card products',
        subCategories: [
          {
            id: 'subcat-003-coral',
            name: 'Coral Card',
            description: 'Entry-level card',
            services: [
              {
                id: 'svc-003-coral-standard',
                name: 'Coral Card',
                status: 'active',
                users: 780,
                interestRate: '16.0%',
                maxLimit: '₹80,000',
                minIncome: '₹1,80,000',
                onboardingDate: '2023-03-08',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'bank-004',
    name: 'Axis Bank',
    code: 'AXIS',
    logo: '⚙️',
    status: 'active',
    joinDate: '2023-04-01',
    totalUsers: 2650,
    totalServices: 12,
    monthlyGrowth: 5.5,
    categories: [
      {
        id: 'cat-004-loans',
        name: 'Loans',
        icon: '💰',
        description: 'Various loan products',
        subCategories: [
          {
            id: 'subcat-004-personal',
            name: 'Personal Loan',
            description: 'Unsecured personal loans',
            services: [
              {
                id: 'svc-004-personal-basic',
                name: 'Axis Personal Loan',
                status: 'active',
                users: 380,
                interestRate: '9.8%',
                maxAmount: '₹1,50,000',
                minCibil: 710,
                onboardingDate: '2023-04-05',
              },
            ],
          },
        ],
      },
      {
        id: 'cat-004-cards',
        name: 'Credit Cards',
        icon: '💳',
        description: 'Credit card products',
        subCategories: [
          {
            id: 'subcat-004-select',
            name: 'Select Card',
            description: 'Select membership card',
            services: [
              {
                id: 'svc-004-select-standard',
                name: 'Select Card',
                status: 'active',
                users: 620,
                interestRate: '15.2%',
                maxLimit: '₹2,00,000',
                minIncome: '₹3,50,000',
                onboardingDate: '2023-04-03',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'bank-005',
    name: 'Kotak Mahindra Bank',
    code: 'KOTAK',
    logo: '🏭',
    status: 'active',
    joinDate: '2023-05-10',
    totalUsers: 2180,
    totalServices: 10,
    monthlyGrowth: 4.9,
    categories: [
      {
        id: 'cat-005-loans',
        name: 'Loans',
        icon: '💰',
        description: 'Various loan products',
        subCategories: [
          {
            id: 'subcat-005-personal',
            name: 'Personal Loan',
            description: 'Unsecured personal loans',
            services: [
              {
                id: 'svc-005-personal-basic',
                name: 'Kotak Personal Loan',
                status: 'active',
                users: 340,
                interestRate: '9.2%',
                maxAmount: '₹3,00,000',
                minCibil: 715,
                onboardingDate: '2023-05-12',
              },
            ],
          },
        ],
      },
      {
        id: 'cat-005-cards',
        name: 'Credit Cards',
        icon: '💳',
        description: 'Credit card products',
        subCategories: [
          {
            id: 'subcat-005-kotak',
            name: 'Kotak Card',
            description: 'Standard card',
            services: [
              {
                id: 'svc-005-card-standard',
                name: 'Kotak Standard Card',
                status: 'active',
                users: 480,
                interestRate: '15.8%',
                maxLimit: '₹1,50,000',
                minIncome: '₹2,80,000',
                onboardingDate: '2023-05-15',
              },
            ],
          },
        ],
      },
    ],
  },
];

/**
 * Platform Categories (independent from banks)
 * These are the main product categories offered across all banks
 */
export const PLATFORM_CATEGORIES = [
  {
    id: 'plat-cat-001',
    name: 'Loans',
    icon: '💰',
    description: 'All loan products available on the platform',
    subCategories: [
      {
        id: 'plat-subcat-001-personal',
        name: 'Personal Loans',
        description: 'Unsecured personal loans from all banks',
        banksOffering: [
          {
            bankId: 'bank-001',
            bankName: 'SBI',
            services: ['svc-001-personal-basic', 'svc-001-personal-premium'],
            totalUsers: 800,
            status: 'active',
            onboardingDate: '2023-01-20',
          },
          {
            bankId: 'bank-002',
            bankName: 'HDFC Bank',
            services: ['svc-002-personal-basic'],
            totalUsers: 580,
            status: 'active',
            onboardingDate: '2023-02-15',
          },
          {
            bankId: 'bank-003',
            bankName: 'ICICI Bank',
            services: ['svc-003-personal-basic'],
            totalUsers: 450,
            status: 'active',
            onboardingDate: '2023-03-10',
          },
          {
            bankId: 'bank-004',
            bankName: 'Axis Bank',
            services: ['svc-004-personal-basic'],
            totalUsers: 380,
            status: 'active',
            onboardingDate: '2023-04-05',
          },
          {
            bankId: 'bank-005',
            bankName: 'Kotak Mahindra Bank',
            services: ['svc-005-personal-basic'],
            totalUsers: 340,
            status: 'active',
            onboardingDate: '2023-05-12',
          },
        ],
      },
      {
        id: 'plat-subcat-001-home',
        name: 'Home Loans',
        description: 'Home loans and mortgages from all banks',
        banksOffering: [
          {
            bankId: 'bank-001',
            bankName: 'SBI',
            services: ['svc-001-home-standard', 'svc-001-home-priority'],
            totalUsers: 470,
            status: 'active',
            onboardingDate: '2023-01-25',
          },
          {
            bankId: 'bank-002',
            bankName: 'HDFC Bank',
            services: ['svc-002-home-standard'],
            totalUsers: 340,
            status: 'active',
            onboardingDate: '2023-02-20',
          },
        ],
      },
      {
        id: 'plat-subcat-001-auto',
        name: 'Auto Loans',
        description: 'Vehicle financing from all banks',
        banksOffering: [
          {
            bankId: 'bank-001',
            bankName: 'SBI',
            services: ['svc-001-auto-twowheel', 'svc-001-auto-fourwheel'],
            totalUsers: 370,
            status: 'active',
            onboardingDate: '2023-02-01',
          },
          {
            bankId: 'bank-003',
            bankName: 'ICICI Bank',
            services: ['svc-003-auto-fourwheel'],
            totalUsers: 280,
            status: 'active',
            onboardingDate: '2023-03-12',
          },
        ],
      },
    ],
  },
  {
    id: 'plat-cat-002',
    name: 'Credit Cards',
    icon: '💳',
    description: 'Credit cards from all banks',
    subCategories: [
      {
        id: 'plat-subcat-002-silver',
        name: 'Silver Cards',
        description: 'Entry-level credit cards',
        banksOffering: [
          {
            bankId: 'bank-001',
            bankName: 'SBI',
            services: ['svc-001-silver-standard'],
            totalUsers: 1250,
            status: 'active',
            onboardingDate: '2023-01-10',
          },
          {
            bankId: 'bank-002',
            bankName: 'HDFC Bank',
            services: ['svc-002-silver-standard'],
            totalUsers: 950,
            status: 'active',
            onboardingDate: '2023-02-12',
          },
          {
            bankId: 'bank-003',
            bankName: 'ICICI Bank',
            services: ['svc-003-coral-standard'],
            totalUsers: 780,
            status: 'active',
            onboardingDate: '2023-03-08',
          },
        ],
      },
      {
        id: 'plat-subcat-002-gold',
        name: 'Gold Cards',
        description: 'Premium credit cards',
        banksOffering: [
          {
            bankId: 'bank-001',
            bankName: 'SBI',
            services: ['svc-001-gold-standard', 'svc-001-gold-business'],
            totalUsers: 920,
            status: 'active',
            onboardingDate: '2023-01-12',
          },
          {
            bankId: 'bank-002',
            bankName: 'HDFC Bank',
            services: ['svc-002-gold-standard'],
            totalUsers: 580,
            status: 'active',
            onboardingDate: '2023-02-14',
          },
        ],
      },
    ],
  },
  {
    id: 'plat-cat-003',
    name: 'Savings',
    icon: '🏦',
    description: 'Savings products from all banks',
    subCategories: [
      {
        id: 'plat-subcat-003-savings',
        name: 'Savings Accounts',
        description: 'Regular savings accounts',
        banksOffering: [
          {
            bankId: 'bank-001',
            bankName: 'SBI',
            services: ['svc-001-savings-regular'],
            totalUsers: 2800,
            status: 'active',
            onboardingDate: '2023-01-01',
          },
        ],
      },
      {
        id: 'plat-subcat-003-fd',
        name: 'Fixed Deposits',
        description: 'Time deposits',
        banksOffering: [
          {
            bankId: 'bank-001',
            bankName: 'SBI',
            services: ['svc-001-fd-regular'],
            totalUsers: 1200,
            status: 'active',
            onboardingDate: '2023-01-05',
          },
        ],
      },
    ],
  },
  {
    id: 'plat-cat-004',
    name: 'Investments',
    icon: '📈',
    description: 'Investment products',
    subCategories: [
      {
        id: 'plat-subcat-004-mf',
        name: 'Mutual Funds',
        description: 'Managed fund investments',
        banksOffering: [
          {
            bankId: 'bank-002',
            bankName: 'HDFC Bank',
            services: ['svc-002-mf-equity'],
            totalUsers: 420,
            status: 'active',
            onboardingDate: '2023-03-01',
          },
        ],
      },
    ],
  },
];
