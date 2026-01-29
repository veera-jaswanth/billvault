const Bill = require('../models/Bill');
const Budget = require('../models/Budget');

// Get spending trends
const getSpendingTrends = async (deviceId, period = 'month') => {
  const now = new Date();
  let startDate;

  switch (period) {
    case 'week':
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case 'month':
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    case 'year':
      startDate = new Date(now.getFullYear(), 0, 1);
      break;
    default:
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
  }

  const bills = await Bill.find({
    deviceId,
    purchaseDate: { $gte: startDate }
  }).sort({ purchaseDate: 1 });

  // Group by date
  const trends = {};
  bills.forEach(bill => {
    const date = bill.purchaseDate.toISOString().split('T')[0];
    trends[date] = (trends[date] || 0) + bill.amount;
  });

  return Object.entries(trends).map(([date, amount]) => ({ date, amount }));
};

// Get category breakdown
const getCategoryBreakdown = async (deviceId) => {
  const bills = await Bill.find({ deviceId });

  const breakdown = {};
  bills.forEach(bill => {
    breakdown[bill.category] = (breakdown[bill.category] || 0) + bill.amount;
  });

  return Object.entries(breakdown).map(([category, amount]) => ({ category, amount }));
};

// Get top merchants
const getTopMerchants = async (deviceId, limit = 5) => {
  const merchants = await Bill.aggregate([
    { $match: { deviceId } },
    {
      $group: {
        _id: '$merchantName',
        totalSpent: { $sum: '$amount' },
        billCount: { $sum: 1 }
      }
    },
    { $sort: { totalSpent: -1 } },
    { $limit: limit }
  ]);

  return merchants.map(merchant => ({
    name: merchant._id,
    totalSpent: merchant.totalSpent,
    billCount: merchant.billCount
  }));
};

// Get monthly summary
const getMonthlySummary = async (deviceId) => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const bills = await Bill.find({
    deviceId,
    purchaseDate: { $gte: startOfMonth }
  });

  const totalSpent = bills.reduce((sum, bill) => sum + bill.amount, 0);
  const billCount = bills.length;
  const averageBill = billCount > 0 ? totalSpent / billCount : 0;

  return {
    totalSpent,
    billCount,
    averageBill,
    period: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  };
};

// Get budget status
const getBudgetStatus = async (deviceId) => {
  const budgets = await Budget.find({ deviceId });

  const status = await Promise.all(budgets.map(async (budget) => {
    const now = new Date();
    let startDate, endDate;

    if (budget.period === 'monthly') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    } else if (budget.period === 'weekly') {
      const dayOfWeek = now.getDay();
      startDate = new Date(now.getTime() - dayOfWeek * 24 * 60 * 60 * 1000);
      endDate = new Date(startDate.getTime() + 6 * 24 * 60 * 60 * 1000);
    }

    const spent = await Bill.aggregate([
      {
        $match: {
          deviceId,
          category: budget.category,
          purchaseDate: { $gte: startDate, $lte: endDate }
        }
      },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const spentAmount = spent.length > 0 ? spent[0].total : 0;

    return {
      category: budget.category,
      budgetAmount: budget.amount,
      spentAmount,
      remaining: budget.amount - spentAmount,
      percentage: (spentAmount / budget.amount) * 100
    };
  }));

  return status;
};

module.exports = {
  getSpendingTrends,
  getCategoryBreakdown,
  getTopMerchants,
  getMonthlySummary,
  getBudgetStatus
};