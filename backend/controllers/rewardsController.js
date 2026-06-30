// rewardsController.js - Handle loyalty records, offer coupons creation and verification
const Customer = require('../models/Customer');
const Offer = require('../models/Offer');

// Fetch user loyalty points summary
exports.getLoyaltyStatus = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.user._id).select('loyaltyPoints name email');
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer record not found' });
    }
    res.json({ success: true, loyaltyPoints: customer.loyaltyPoints || 0 });
  } catch (error) {
    next(error);
  }
};

// Create a promo offer (Admin Only)
exports.createOffer = async (req, res, next) => {
  try {
    const { code, type, value, expiryDate, active } = req.body;

    const exists = await Offer.findOne({ code: code.toUpperCase() });
    if (exists) {
      return res.status(400).json({ success: false, message: 'Promo code already exists' });
    }

    const offer = await Offer.create({
      code: code.toUpperCase(),
      type,
      value,
      expiryDate,
      active
    });

    res.status(201).json({ success: true, offer });
  } catch (error) {
    next(error);
  }
};

// Fetch active offers
exports.getOffers = async (req, res, next) => {
  try {
    const offers = await Offer.find({ active: true, expiryDate: { $gt: new Date() } });
    res.json({ success: true, offers });
  } catch (error) {
    next(error);
  }
};

// Verify a promo coupon code
exports.verifyOffer = async (req, res, next) => {
  try {
    const { code } = req.body;
    
    if (!code) {
      return res.status(400).json({ success: false, message: 'Please specify promo code' });
    }

    const offer = await Offer.findOne({ code: code.toUpperCase(), active: true });
    
    if (!offer) {
      return res.status(404).json({ success: false, message: 'Promo code is invalid' });
    }

    if (new Date(offer.expiryDate) < new Date()) {
      return res.status(400).json({ success: false, message: 'Promo code has expired' });
    }

    res.json({
      success: true,
      message: 'Promo code applied successfully!',
      offer: {
        code: offer.code,
        type: offer.type,
        value: offer.value
      }
    });
  } catch (error) {
    next(error);
  }
};
