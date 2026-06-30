// inventoryRoutes.js - Route bindings for inventory raw stocks
const express = require('express');
const router = express.Router();
const { getInventory, createInventoryItem, updateInventoryItem } = require('../controllers/inventoryController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, adminOnly, getInventory);
router.post('/', protect, adminOnly, createInventoryItem);
router.put('/:id', protect, adminOnly, updateInventoryItem);

module.exports = router;
