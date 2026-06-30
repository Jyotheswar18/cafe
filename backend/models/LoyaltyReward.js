// LoyaltyReward.js - Customer Reward Points Schema
const mongoose = require('mongoose');

const LoyaltyRewardSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true,
    unique: true
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  pointsRedeemed: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('LoyaltyReward', LoyaltyRewardSchema);
