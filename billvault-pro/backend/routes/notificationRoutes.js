const express = require('express');
const router = express.Router();
const {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification
} = require('../controllers/notificationController');
const deviceValidator = require('../middleware/deviceValidator');

// All routes require device validation
router.use(deviceValidator);

router.get('/', getNotifications);
router.post('/mark-read/:id', markAsRead);
router.post('/mark-all-read', markAllAsRead);
router.delete('/:id', deleteNotification);

module.exports = router;