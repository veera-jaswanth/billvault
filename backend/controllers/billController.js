const Bill = require('../models/Bill');

// @route   POST /api/bills/upload
// @desc    Upload a bill
// @access  Private
exports.uploadBill = async (req, res) => {
  try {
    const {
      billImageBase64,
      merchantName,
      amount,
      orderId,
      latitude,
      longitude,
      source,
      purchaseDate,
      returnDeadline,
      billText,
    } = req.body;

    if (!merchantName) {
      return res.status(400).json({ error: 'Merchant name is required' });
    }

    if (!source) {
      return res.status(400).json({ error: 'Source is required' });
    }

    const bill = await Bill.create({
      userId: req.userId,
      billImageBase64,
      merchantName,
      amount,
      orderId,
      latitude,
      longitude,
      source,
      purchaseDate: purchaseDate ? new Date(purchaseDate) : Date.now(),
      returnDeadline: returnDeadline ? new Date(returnDeadline) : null,
      billText,
    });

    res.status(201).json(bill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @route   GET /api/bills
// @desc    Get all bills with pagination and filters
// @access  Private
exports.getBills = async (req, res) => {
  try {
    const { page = 1, limit = 10, source, startDate, endDate } = req.query;

    const filter = { userId: req.userId };

    if (source) {
      filter.source = source;
    }

    if (startDate || endDate) {
      filter.purchaseDate = {};
      if (startDate) {
        filter.purchaseDate.$gte = new Date(startDate);
      }
      if (endDate) {
        filter.purchaseDate.$lte = new Date(endDate);
      }
    }

    const skip = (page - 1) * limit;

    const bills = await Bill.find(filter)
      .sort({ purchaseDate: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Bill.countDocuments(filter);

    res.json({
      bills,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @route   GET /api/bills/search
// @desc    Search bills by merchant name or order ID
// @access  Private
exports.searchBills = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const bills = await Bill.find(
      {
        $text: { $search: q },
        userId: req.userId,
      },
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .limit(20);

    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @route   GET /api/bills/expiring
// @desc    Get bills with return deadline within 7 days
// @access  Private
exports.getExpiringBills = async (req, res) => {
  try {
    const today = new Date();
    const sevenDaysLater = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

    const bills = await Bill.find({
      userId: req.userId,
      returnDeadline: {
        $gte: today,
        $lte: sevenDaysLater,
      },
    }).sort({ returnDeadline: 1 });

    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @route   DELETE /api/bills/:id
// @desc    Delete a bill
// @access  Private
exports.deleteBill = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);

    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    if (bill.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to delete this bill' });
    }

    await Bill.findByIdAndDelete(req.params.id);

    res.json({ message: 'Bill deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
