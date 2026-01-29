const mongoose = require('mongoose');

const BillSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  billImageBase64: {
    type: String,
    default: null,
  },
  merchantName: {
    type: String,
    required: [true, 'Please provide a merchant name'],
    trim: true,
  },
  amount: {
    type: String,
    default: null,
  },
  orderId: {
    type: String,
    default: null,
  },
  latitude: {
    type: Number,
    default: null,
  },
  longitude: {
    type: Number,
    default: null,
  },
  source: {
    type: String,
    enum: ['Offline', 'SMS', 'WhatsApp', 'Email'],
    required: true,
  },
  purchaseDate: {
    type: Date,
    default: Date.now,
  },
  returnDeadline: {
    type: Date,
    default: null,
  },
  billText: {
    type: String,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create text index for search
BillSchema.index({ merchantName: 'text', orderId: 'text' });

module.exports = mongoose.model('Bill', BillSchema);
