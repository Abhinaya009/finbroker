import { useState, useEffect, useCallback } from 'react';
import { fetchDashboardKPIs, fetchDashboardKPIsWithDateRange } from '../services/dashboardAPI';

/**
 * Custom hook for managing dashboard KPI metrics
 * Handles fetching, loading states, and auto-refresh
 */
export const useDashboardKPIs = (filters = {}, autoRefreshInterval = null) => {
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchKPIs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      let response;
      if (filters.startDate && filters.endDate) {
        response = await fetchDashboardKPIsWithDateRange(filters.startDate, filters.endDate);
      } else {
        response = await fetchDashboardKPIs(filters);
      }

      if (response.success) {
        setKpis(response.data);
        setLastUpdated(response.timestamp);
      } else {
        throw new Error('Failed to fetch KPIs');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching dashboard KPIs:', err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Initial fetch
  useEffect(() => {
    fetchKPIs();
  }, [fetchKPIs]);

  // Auto-refresh if interval is provided
  useEffect(() => {
    if (!autoRefreshInterval) return;

    const intervalId = setInterval(() => {
      fetchKPIs();
    }, autoRefreshInterval);

    return () => clearInterval(intervalId);
  }, [autoRefreshInterval, fetchKPIs]);

  const refresh = useCallback(() => {
    fetchKPIs();
  }, [fetchKPIs]);

  return {
    kpis,
    loading,
    error,
    lastUpdated,
    refresh,
  };
};
