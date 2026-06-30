// orderRoutes.js - Route bindings for order module
const express = require('express');
const router = express.Router();
const { createOrder, getOrderHistory, getOrderById, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', protect, createOrder);
router.get('/history', protect, getOrderHistory);
router.get('/admin', protect, adminOnly, getAllOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/status', protect, adminOnly, updateOrderStatus);

module.exports = router;
