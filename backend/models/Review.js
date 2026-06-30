// Review.js - Customer Ratings & Feedback Schema
const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  menuItemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MenuItem',
    default: null // Null if the review is about the overall cafe experience
  },
  rating: {
    type: Number,
    required: [true, 'Please provide rating from 1 to 5'],
    min: [1, 'Minimum rating is 1 star'],
    max: [5, 'Maximum rating is 5 stars']
  },
  comment: {
    type: String,
    required: [true, 'Please write review content'],
    trim: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Review', ReviewSchema);
