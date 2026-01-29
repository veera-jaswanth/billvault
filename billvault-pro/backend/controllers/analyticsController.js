const {
  getSpendingTrends,
  getCategoryBreakdown,
  getTopMerchants,
  getMonthlySummary,
  getBudgetStatus
} = require('../services/analyticsService');

// Get spending trends
const getSpendingTrendsHandler = async (req, res) => {
  try {
    const { deviceId } = req;
    const { period } = req.query;

    const trends = await getSpendingTrends(deviceId, period);
    res.json(trends);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get category breakdown
const getCategoryBreakdownHandler = async (req, res) => {
  try {
    const { deviceId } = req;

    const breakdown = await getCategoryBreakdown(deviceId);
    res.json(breakdown);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get top merchants
const getTopMerchantsHandler = async (req, res) => {
  try {
    const { deviceId } = req;

    const merchants = await getTopMerchants(deviceId);
    res.json(merchants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get monthly summary
const getMonthlySummaryHandler = async (req, res) => {
  try {
    const { deviceId } = req;

    const summary = await getMonthlySummary(deviceId);
    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get budget status
const getBudgetStatusHandler = async (req, res) => {
  try {
    const { deviceId } = req;

    const status = await getBudgetStatus(deviceId);
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getSpendingTrendsHandler,
  getCategoryBreakdownHandler,
  getTopMerchantsHandler,
  getMonthlySummaryHandler,
  getBudgetStatusHandler
};