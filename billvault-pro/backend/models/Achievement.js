const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    index: true
  },
  badgeId: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  unlockedAt: {
    type: Date,
    default: Date.now
  },
  claimed: {
    type: Boolean,
    default: false
  }
});

// Index for efficient queries
achievementSchema.index({ deviceId: 1, badgeId: 1 });

module.exports = mongoose.model('Achievement', achievementSchema);