/**
 * useFetch Hook
 * Custom hook for data fetching with loading and error states
 */

import { useState, useEffect, useCallback } from 'react';

export const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // For now, simulate API delay
      // Replace this with actual API call using axios or fetch
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Mock successful response
      setData({ success: true, message: 'Data loaded' });
      setLoading(false);
    } catch (err) {
      setError(err.message || 'An error occurred');
      setLoading(false);
    }
  }, [url, options]);

  useEffect(() => {
    if (url) {
      fetchData();
    }
  }, [url, fetchData]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
};
