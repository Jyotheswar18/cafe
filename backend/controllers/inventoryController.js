// inventoryController.js - Handle cafe raw ingredient and stock counts
const Inventory = require('../models/Inventory');

// Fetch all inventory items (Admin Only)
exports.getInventory = async (req, res, next) => {
  try {
    const stockList = await Inventory.find().populate('menuItemId', 'name category price');
    res.json({ success: true, inventory: stockList });
  } catch (error) {
    next(error);
  }
};

// Create a stock item
exports.createInventoryItem = async (req, res, next) => {
  try {
    const { menuItemId, ingredientName, stockLevel, unit, reorderLevel } = req.body;

    const exists = await Inventory.findOne({ ingredientName });
    if (exists) {
      return res.status(400).json({ success: false, message: 'Ingredient entry already exists' });
    }

    const item = await Inventory.create({
      menuItemId: menuItemId || null,
      ingredientName,
      stockLevel,
      unit,
      reorderLevel
    });

    res.status(201).json({ success: true, inventoryItem: item });
  } catch (error) {
    next(error);
  }
};

// Update stock level (Admin Only)
exports.updateInventoryItem = async (req, res, next) => {
  try {
    const { stockLevel, reorderLevel } = req.body;
    const item = await Inventory.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ success: false, message: 'Stock item not found' });
    }

    if (stockLevel !== undefined) item.stockLevel = stockLevel;
    if (reorderLevel !== undefined) item.reorderLevel = reorderLevel;

    await item.save();
    res.json({ success: true, message: 'Stock level updated successfully', inventoryItem: item });
  } catch (error) {
    next(error);
  }
};
