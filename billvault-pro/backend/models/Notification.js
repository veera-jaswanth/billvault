const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    index: true
  },
  type: {
    type: String,
    required: true,
    enum: ['bill_expiring', 'budget_exceeded', 'weekly_summary', 'achievement_unlocked', 'shopping_zone']
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  read: {
    type: Boolean,
    default: false
  },
  actionUrl: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient queries
notificationSchema.index({ deviceId: 1, read: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);