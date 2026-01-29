const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    index: true
  },
  billImageBase64: {
    type: String,
    required: false
  },
  merchantName: {
    type: String,
    required: true,
    trim: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  orderId: {
    type: String,
    trim: true
  },
  latitude: {
    type: Number,
    min: -90,
    max: 90
  },
  longitude: {
    type: Number,
    min: -180,
    max: 180
  },
  locationName: {
    type: String,
    trim: true
  },
  source: {
    type: String,
    enum: ['Offline', 'SMS', 'WhatsApp', 'Email'],
    default: 'Offline'
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  purchaseDate: {
    type: Date,
    default: Date.now
  },
  returnDeadline: {
    type: Date
  },
  billText: {
    type: String
  },
  items: [{
    name: String,
    quantity: Number,
    price: Number
  }],
  gstAmount: {
    type: Number,
    default: 0
  },
  returned: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
billSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for efficient queries
billSchema.index({ deviceId: 1, createdAt: -1 });
billSchema.index({ deviceId: 1, category: 1 });
billSchema.index({ deviceId: 1, merchantName: 1 });

module.exports = mongoose.model('Bill', billSchema);