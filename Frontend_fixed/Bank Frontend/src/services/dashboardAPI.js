/**
 * Dashboard API Service
 * Simulates backend API calls for dashboard KPI metrics
 */

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data generator for different time periods
const generateMetrics = (period = 'current') => {
  const baseMetrics = {
    current: {
      totalCustomers: 1245,
      activeServices: 12,
      openComplaints: 4,
      totalRevenue: 2850000,
      newCustomers: 98,
    },
    previous: {
      totalCustomers: 1152,
      activeServices: 11,
      openComplaints: 5,
      totalRevenue: 2650000,
      newCustomers: 85,
    },
  };

  return baseMetrics[period] || baseMetrics.current;
};

// Calculate percentage change
const calculateChange = (current, previous) => {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
};

// Fetch dashboard KPI metrics
export const fetchDashboardKPIs = async (filters = {}) => {
  await delay(800); // Simulate network delay

  const currentMetrics = generateMetrics('current');
  const previousMetrics = generateMetrics('previous');

  // Calculate dynamic metrics
  const totalCustomersChange = calculateChange(currentMetrics.totalCustomers, previousMetrics.totalCustomers);
  const activeServicesChange = calculateChange(currentMetrics.activeServices, previousMetrics.activeServices);
  const complaintsChange = calculateChange(currentMetrics.openComplaints, previousMetrics.openComplaints);
  const growthRate = calculateChange(currentMetrics.totalRevenue, previousMetrics.totalRevenue);

  return {
    success: true,
    data: {
      totalCustomers: {
        label: 'Total Customers',
        value: currentMetrics.totalCustomers,
        change: totalCustomersChange,
        previousValue: previousMetrics.totalCustomers,
        icon: 'Users',
        highlight: false,
      },
      activeServices: {
        label: 'Active Services',
        value: currentMetrics.activeServices,
        change: activeServicesChange,
        previousValue: previousMetrics.activeServices,
        icon: 'Briefcase',
        highlight: false,
      },
      openComplaints: {
        label: 'Open Complaints',
        value: currentMetrics.openComplaints,
        change: complaintsChange,
        previousValue: previousMetrics.openComplaints,
        icon: 'AlertCircle',
        highlight: currentMetrics.openComplaints > 0,
      },
      growthRate: {
        label: 'Growth Rate',
        value: growthRate,
        change: calculateChange(growthRate, 12.1),
        previousValue: 12.1,
        icon: 'TrendingUp',
        highlight: false,
        isPercentage: true,
      },
    },
    timestamp: new Date().toISOString(),
  };
};

// Fetch dashboard metrics with date range filter
export const fetchDashboardKPIsWithDateRange = async (startDate, endDate) => {
  await delay(800);

  // Simulate different data based on date range
  const daysDiff = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
  
  const multiplier = daysDiff > 90 ? 1.5 : daysDiff > 30 ? 1.2 : 1.0;
  
  const currentMetrics = {
    totalCustomers: Math.round(1245 * multiplier),
    activeServices: Math.round(12 * multiplier),
    openComplaints: Math.max(1, Math.round(4 / multiplier)),
    totalRevenue: Math.round(2850000 * multiplier),
  };

  const previousMetrics = {
    totalCustomers: Math.round(1152 * multiplier),
    activeServices: Math.round(11 * multiplier),
    openComplaints: Math.round(5 / multiplier),
    totalRevenue: Math.round(2650000 * multiplier),
  };

  const totalCustomersChange = calculateChange(currentMetrics.totalCustomers, previousMetrics.totalCustomers);
  const activeServicesChange = calculateChange(currentMetrics.activeServices, previousMetrics.activeServices);
  const complaintsChange = calculateChange(currentMetrics.openComplaints, previousMetrics.openComplaints);
  const growthRate = calculateChange(currentMetrics.totalRevenue, previousMetrics.totalRevenue);

  return {
    success: true,
    data: {
      totalCustomers: {
        label: 'Total Customers',
        value: currentMetrics.totalCustomers,
        change: totalCustomersChange,
        previousValue: previousMetrics.totalCustomers,
        icon: 'Users',
        highlight: false,
      },
      activeServices: {
        label: 'Active Services',
        value: currentMetrics.activeServices,
        change: activeServicesChange,
        previousValue: previousMetrics.activeServices,
        icon: 'Briefcase',
        highlight: false,
      },
      openComplaints: {
        label: 'Open Complaints',
        value: currentMetrics.openComplaints,
        change: complaintsChange,
        previousValue: previousMetrics.openComplaints,
        icon: 'AlertCircle',
        highlight: currentMetrics.openComplaints > 0,
      },
      growthRate: {
        label: 'Growth Rate',
        value: growthRate,
        change: calculateChange(growthRate, 12.1),
        previousValue: 12.1,
        icon: 'TrendingUp',
        highlight: false,
        isPercentage: true,
      },
    },
    dateRange: { startDate, endDate },
    timestamp: new Date().toISOString(),
  };
};
