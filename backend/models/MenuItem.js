// MenuItem.js - Menu Item Database Schema
const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide name of menu item'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide description of menu item'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Please specify category'],
    enum: [
      'Coffee', 'Tea', 'Cold Beverages', 'Milkshakes', 'Mocktails',
      'Pizza', 'Burger', 'Sandwich', 'Pasta', 'Fries',
      'Desserts', 'Ice Cream', 'Breakfast', 'Combos', 'Seasonal Specials'
    ]
  },
  price: {
    type: Number,
    required: [true, 'Please specify item base price'],
    min: [0, 'Price cannot be negative']
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  imageUrl: {
    type: String,
    default: ''
  },
  customizationOptions: {
    sizes: {
      type: [
        {
          name: { type: String, required: true }, // Regular, Medium, Large
          priceMarkup: { type: Number, default: 0 }
        }
      ],
      default: [
        { name: 'Regular', priceMarkup: 0 },
        { name: 'Medium', priceMarkup: 1.00 },
        { name: 'Large', priceMarkup: 1.80 }
      ]
    },
    sugarLevels: {
      type: [String],
      default: ['None', 'Low', 'Medium', 'Extra']
    },
    iceLevels: {
      type: [String],
      default: ['None', 'Less', 'Medium', 'Full']
    },
    toppings: {
      type: [
        {
          name: { type: String, required: true },
          priceMarkup: { type: Number, default: 0 }
        }
      ],
      default: []
    }
  }
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', MenuItemSchema);
