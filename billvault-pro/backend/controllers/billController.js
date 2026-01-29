const Bill = require('../models/Bill');
const { scanBill } = require('../services/ocrService');
const { validateCategory } = require('../services/categoryService');

// Upload bill
const uploadBill = async (req, res) => {
  try {
    const {
      deviceId,
      billImageBase64,
      merchantName,
      amount,
      orderId,
      latitude,
      longitude,
      locationName,
      source = 'Offline',
      category,
      purchaseDate,
      returnDeadline,
      billText,
      items,
      gstAmount
    } = req.body;

    // Validate category
    if (!validateCategory(category)) {
      return res.status(400).json({ error: 'Invalid category' });
    }

    const bill = new Bill({
      deviceId,
      billImageBase64,
      merchantName,
      amount: parseFloat(amount),
      orderId,
      latitude: latitude ? parseFloat(latitude) : undefined,
      longitude: longitude ? parseFloat(longitude) : undefined,
      locationName,
      source,
      category,
      purchaseDate: purchaseDate ? new Date(purchaseDate) : new Date(),
      returnDeadline: returnDeadline ? new Date(returnDeadline) : undefined,
      billText,
      items,
      gstAmount: gstAmount ? parseFloat(gstAmount) : 0
    });

    await bill.save();
    res.status(201).json(bill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get bills with pagination
const getBills = async (req, res) => {
  try {
    const { deviceId } = req;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const bills = await Bill.find({ deviceId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Bill.countDocuments({ deviceId });

    res.json({
      bills,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single bill
const getBill = async (req, res) => {
  try {
    const { deviceId } = req;
    const bill = await Bill.findOne({ _id: req.params.id, deviceId });

    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    res.json(bill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update bill
const updateBill = async (req, res) => {
  try {
    const { deviceId } = req;
    const updates = req.body;

    // Validate category if provided
    if (updates.category && !validateCategory(updates.category)) {
      return res.status(400).json({ error: 'Invalid category' });
    }

    const bill = await Bill.findOneAndUpdate(
      { _id: req.params.id, deviceId },
      updates,
      { new: true }
    );

    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    res.json(bill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete bill
const deleteBill = async (req, res) => {
  try {
    const { deviceId } = req;
    const bill = await Bill.findOneAndDelete({ _id: req.params.id, deviceId });

    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    res.json({ message: 'Bill deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Search bills
const searchBills = async (req, res) => {
  try {
    const { deviceId } = req;
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Search query required' });
    }

    const bills = await Bill.find({
      deviceId,
      $or: [
        { merchantName: new RegExp(q, 'i') },
        { orderId: new RegExp(q, 'i') },
        { category: new RegExp(q, 'i') },
        { billText: new RegExp(q, 'i') }
      ]
    }).sort({ createdAt: -1 }).limit(50);

    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get expiring bills
const getExpiringBills = async (req, res) => {
  try {
    const { deviceId } = req;
    const now = new Date();
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const bills = await Bill.find({
      deviceId,
      returnDeadline: { $gte: now, $lte: sevenDaysFromNow },
      returned: false
    }).sort({ returnDeadline: 1 });

    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Batch upload bills
const batchUploadBills = async (req, res) => {
  try {
    const { deviceId, bills } = req.body;

    if (!Array.isArray(bills)) {
      return res.status(400).json({ error: 'Bills must be an array' });
    }

    const savedBills = [];

    for (const billData of bills) {
      if (!validateCategory(billData.category)) {
        return res.status(400).json({ error: `Invalid category: ${billData.category}` });
      }

      const bill = new Bill({
        deviceId,
        ...billData,
        amount: parseFloat(billData.amount),
        purchaseDate: billData.purchaseDate ? new Date(billData.purchaseDate) : new Date(),
        returnDeadline: billData.returnDeadline ? new Date(billData.returnDeadline) : undefined,
        gstAmount: billData.gstAmount ? parseFloat(billData.gstAmount) : 0
      });

      await bill.save();
      savedBills.push(bill);
    }

    res.status(201).json(savedBills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// OCR scan
const ocrScan = async (req, res) => {
  try {
    const { imageBase64 } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ error: 'Image required' });
    }

    const result = await scanBill(imageBase64);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  uploadBill,
  getBills,
  getBill,
  updateBill,
  deleteBill,
  searchBills,
  getExpiringBills,
  batchUploadBills,
  ocrScan
};