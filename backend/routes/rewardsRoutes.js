// rewardsRoutes.js - Route mappings for rewards and coupons
const express = require('express');
const router = express.Router();
const { getLoyaltyStatus, createOffer, getOffers, verifyOffer } = require('../controllers/rewardsController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/status', protect, getLoyaltyStatus);
router.post('/offers', protect, adminOnly, createOffer);
router.get('/offers', getOffers);
router.post('/offers/verify', protect, verifyOffer);

module.exports = router;
