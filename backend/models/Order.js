// Order.js - Customer Order Schema Model
const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
  menuItemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MenuItem',
    required: true
  },
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  size: { type: String, default: 'Regular' },
  customizations: {
    sugar: { type: String, default: 'Medium' },
    ice: { type: String, default: 'Medium' },
    extraCheese: { type: Boolean, default: false },
    toppings: [String]
  },
  unitPrice: { type: Number, required: true }
});

const OrderSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  items: [OrderItemSchema],
  orderType: {
    type: String,
    required: true,
    enum: ['Dine-In', 'Takeaway', 'Delivery']
  },
  status: {
    type: String,
    required: true,
    enum: ['Pending', 'Preparing', 'Ready', 'Dispatched', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  subtotal: { type: Number, required: true },
  tax: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  total: { type: Number, required: true },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed'],
    default: 'Pending'
  },
  paymentMethod: {
    type: String,
    enum: ['Card', 'UPI', 'Cash', 'NetBanking'],
    default: 'Card'
  },
  deliveryAddress: { type: String, default: '' },
  contactPhone: { type: String, default: '' },
  tableNumber: { type: String, default: '' },
  pointsRedeemed: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
