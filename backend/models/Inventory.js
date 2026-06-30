// Inventory.js - Ingredient & Stock Monitoring Schema
const mongoose = require('mongoose');

const InventorySchema = new mongoose.Schema({
  menuItemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MenuItem',
    default: null // Can be standalone ingredients like milk, coffee beans, cups
  },
  ingredientName: {
    type: String,
    required: [true, 'Please specify ingredient name'],
    trim: true,
    unique: true
  },
  stockLevel: {
    type: Number,
    required: [true, 'Please specify stock level'],
    min: [0, 'Stock level cannot be negative']
  },
  unit: {
    type: String,
    required: [true, 'Please specify measurement unit (e.g. kg, liters, units)'],
    trim: true
  },
  reorderLevel: {
    type: Number,
    required: [true, 'Please specify reorder threshold level'],
    min: [0, 'Reorder level cannot be negative']
  }
}, { timestamps: true });

module.exports = mongoose.model('Inventory', InventorySchema);
