/**
 * Customer Insights Context - State management for customer analytics
 * Handles customer segmentation, engagement, and retention data
 */

import { createContext, useContext, useState } from 'react';

const CustomerInsightsContext = createContext();

export const useCustomerInsights = () => {
  const context = useContext(CustomerInsightsContext);
  if (!context) {
    throw new Error('useCustomerInsights must be used within CustomerInsightsProvider');
  }
  return context;
};

export const CustomerInsightsProvider = ({ children }) => {
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const value = {
    selectedSegment,
    setSelectedSegment,
    timeRange,
    setTimeRange,
    selectedCustomer,
    setSelectedCustomer,
  };

  return (
    <CustomerInsightsContext.Provider value={value}>
      {children}
    </CustomerInsightsContext.Provider>
  );
};
