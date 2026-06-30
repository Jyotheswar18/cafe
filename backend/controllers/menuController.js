// menuController.js - Handle menu fetching, filters, and admin CRUD
const MenuItem = require('../models/MenuItem');

// Fetch all menu items with search and category filters
exports.getMenuItems = async (req, res, next) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const items = await MenuItem.find(query);
    res.json({ success: true, items });
  } catch (error) {
    next(error);
  }
};

// Fetch single menu item
exports.getMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    res.json({ success: true, item });
  } catch (error) {
    next(error);
  }
};

// Create menu item (Admin Only)
exports.createMenuItem = async (req, res, next) => {
  try {
    const { name, description, category, price, isAvailable, imageUrl, customizationOptions } = req.body;
    const item = await MenuItem.create({
      name, description, category, price, isAvailable, imageUrl, customizationOptions
    });
    res.status(201).json({ success: true, item });
  } catch (error) {
    next(error);
  }
};

// Update menu item (Admin Only)
exports.updateMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    res.json({ success: true, item });
  } catch (error) {
    next(error);
  }
};

// Delete menu item (Admin Only)
exports.deleteMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    res.json({ success: true, message: 'Menu item deleted successfully' });
  } catch (error) {
    next(error);
  }
};
