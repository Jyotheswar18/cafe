// reviewRoutes.js - Route bindings for reviews
const express = require('express');
const router = express.Router();
const { createReview, getMenuItemReviews, getAllReviews, deleteReview } = require('../controllers/reviewController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', protect, createReview);
router.get('/item/:menuItemId', getMenuItemReviews);
router.get('/admin', protect, adminOnly, getAllReviews);
router.delete('/:id', protect, adminOnly, deleteReview);

module.exports = router;
