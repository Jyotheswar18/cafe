// Payment.js - Transaction Records Database Schema
const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  paymentMethod: {
    type: String,
    required: true,
    enum: ['Card', 'UPI', 'Cash', 'NetBanking']
  },
  transactionId: {
    type: String,
    required: true,
    default: function() {
      return 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    }
  },
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    required: true,
    enum: ['Pending', 'Completed', 'Failed'],
    default: 'Pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('Payment', PaymentSchema);
