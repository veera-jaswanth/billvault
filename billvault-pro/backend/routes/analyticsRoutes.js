const express = require('express');
const router = express.Router();
const {
  getSpendingTrendsHandler,
  getCategoryBreakdownHandler,
  getTopMerchantsHandler,
  getMonthlySummaryHandler,
  getBudgetStatusHandler
} = require('../controllers/analyticsController');
const deviceValidator = require('../middleware/deviceValidator');

// All routes require device validation
router.use(deviceValidator);

router.get('/spending-trends', getSpendingTrendsHandler);
router.get('/category-breakdown', getCategoryBreakdownHandler);
router.get('/top-merchants', getTopMerchantsHandler);
router.get('/monthly-summary', getMonthlySummaryHandler);
router.get('/budget-status', getBudgetStatusHandler);

module.exports = router;