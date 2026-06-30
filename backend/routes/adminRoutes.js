// adminRoutes.js - Route bindings for administrative KPIs and analytics
const express = require('express');
const router = express.Router();
const { getDashboardSummary, getCustomers, getSalesReport } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/dashboard-summary', protect, adminOnly, getDashboardSummary);
router.get('/customers', protect, adminOnly, getCustomers);
router.get('/reports/sales', protect, adminOnly, getSalesReport);

module.exports = router;
