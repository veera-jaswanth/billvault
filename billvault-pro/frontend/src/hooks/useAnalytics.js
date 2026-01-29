import { useState, useEffect } from 'react';
import { useDevice } from '../contexts/DeviceContext';
import api from '../utils/api';

export const useAnalytics = () => {
  const { deviceId } = useDevice();
  const [spendingTrends, setSpendingTrends] = useState([]);
  const [categoryBreakdown, setCategoryBreakdown] = useState([]);
  const [topMerchants, setTopMerchants] = useState([]);
  const [monthlySummary, setMonthlySummary] = useState(null);
  const [budgetStatus, setBudgetStatus] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSpendingTrends = async (period = 'month') => {
    if (!deviceId) return;
    try {
      const response = await api.get('/analytics/spending-trends', {
        params: { deviceId, period }
      });
      setSpendingTrends(response.data);
    } catch (error) {
      console.error('Error fetching spending trends:', error);
    }
  };

  const fetchCategoryBreakdown = async () => {
    if (!deviceId) return;
    try {
      const response = await api.get('/analytics/category-breakdown', {
        params: { deviceId }
      });
      setCategoryBreakdown(response.data);
    } catch (error) {
      console.error('Error fetching category breakdown:', error);
    }
  };

  const fetchTopMerchants = async () => {
    if (!deviceId) return;
    try {
      const response = await api.get('/analytics/top-merchants', {
        params: { deviceId }
      });
      setTopMerchants(response.data);
    } catch (error) {
      console.error('Error fetching top merchants:', error);
    }
  };

  const fetchMonthlySummary = async () => {
    if (!deviceId) return;
    try {
      const response = await api.get('/analytics/monthly-summary', {
        params: { deviceId }
      });
      setMonthlySummary(response.data);
    } catch (error) {
      console.error('Error fetching monthly summary:', error);
    }
  };

  const fetchBudgetStatus = async () => {
    if (!deviceId) return;
    try {
      const response = await api.get('/analytics/budget-status', {
        params: { deviceId }
      });
      setBudgetStatus(response.data);
    } catch (error) {
      console.error('Error fetching budget status:', error);
    }
  };

  const fetchAllAnalytics = async () => {
    setLoading(true);
    await Promise.all([
      fetchSpendingTrends(),
      fetchCategoryBreakdown(),
      fetchTopMerchants(),
      fetchMonthlySummary(),
      fetchBudgetStatus()
    ]);
    setLoading(false);
  };

  useEffect(() => {
    if (deviceId) {
      fetchAllAnalytics();
    }
  }, [deviceId]);

  return {
    spendingTrends,
    categoryBreakdown,
    topMerchants,
    monthlySummary,
    budgetStatus,
    loading,
    fetchSpendingTrends,
    fetchCategoryBreakdown,
    fetchTopMerchants,
    fetchMonthlySummary,
    fetchBudgetStatus,
    fetchAllAnalytics
  };
};