const express = require('express');
const {
  uploadBill,
  getBills,
  searchBills,
  getExpiringBills,
  deleteBill,
} = require('../controllers/billController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/upload', auth, uploadBill);
router.get('/expiring', auth, getExpiringBills);
router.get('/search', auth, searchBills);
router.get('/', auth, getBills);
router.delete('/:id', auth, deleteBill);

module.exports = router;
