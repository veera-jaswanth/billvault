const express = require('express');
const router = express.Router();
const {
  uploadBill,
  getBills,
  getBill,
  updateBill,
  deleteBill,
  searchBills,
  getExpiringBills,
  batchUploadBills,
  ocrScan
} = require('../controllers/billController');
const deviceValidator = require('../middleware/deviceValidator');

// All routes require device validation
router.use(deviceValidator);

// Bills CRUD
router.post('/upload', uploadBill);
router.get('/', getBills);
router.get('/search', searchBills);
router.get('/expiring', getExpiringBills);
router.post('/batch-upload', batchUploadBills);

// OCR
router.post('/ocr/scan', ocrScan);

// Single bill operations (must be after specific routes)
router.get('/:id', getBill);
router.put('/:id', updateBill);
router.delete('/:id', deleteBill);

module.exports = router;