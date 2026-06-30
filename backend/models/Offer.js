// Offer.js - Promotions & Coupon Codes Database Schema
const mongoose = require('mongoose');

const OfferSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Please specify coupon code'],
    unique: true,
    trim: true,
    uppercase: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Percentage', 'Fixed'],
    default: 'Percentage'
  },
  value: {
    type: Number,
    required: [true, 'Please specify coupon deduction value'],
    min: [0, 'Deduction value cannot be negative']
  },
  expiryDate: {
    type: Date,
    required: [true, 'Please specify offer expiration date']
  },
  active: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Offer', OfferSchema);
