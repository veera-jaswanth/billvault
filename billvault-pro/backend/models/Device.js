const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  displayName: {
    type: String,
    trim: true
  },
  currency: {
    type: String,
    default: '₹',
    enum: ['₹', '$', '€', '£']
  },
  language: {
    type: String,
    default: 'English',
    enum: ['English', 'Hindi']
  },
  theme: {
    type: String,
    default: 'Auto',
    enum: ['Light', 'Dark', 'Auto']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastActive: {
    type: Date,
    default: Date.now
  }
});

// Update lastActive on save
deviceSchema.pre('save', function(next) {
  this.lastActive = Date.now();
  next();
});

module.exports = mongoose.model('Device', deviceSchema);