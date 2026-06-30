// reviewController.js - Handle reviews and rating submissions
const Review = require('../models/Review');

// Create a review
exports.createReview = async (req, res, next) => {
  try {
    const { menuItemId, rating, comment } = req.body;

    if (!rating || !comment) {
      return res.status(400).json({ success: false, message: 'Please specify rating and comment' });
    }

    const review = await Review.create({
      customerId: req.user._id,
      menuItemId: menuItemId || null,
      rating,
      comment
    });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      review
    });
  } catch (error) {
    next(error);
  }
};

// Get reviews for a specific menu item
exports.getMenuItemReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ menuItemId: req.params.menuItemId })
      .populate('customerId', 'name')
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    next(error);
  }
};

// Get all reviews (Admin and overall reviews)
exports.getAllReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find()
      .populate('customerId', 'name email')
      .populate('menuItemId', 'name')
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    next(error);
  }
};

// Delete a review (Admin/Moderator action)
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }
    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    next(error);
  }
};
