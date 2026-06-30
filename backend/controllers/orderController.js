// orderController.js - Handle customer orders, points calculations, inventory depletion, and payment records
const Order = require('../models/Order');
const Customer = require('../models/Customer');
const Payment = require('../models/Payment');
const Inventory = require('../models/Inventory');

// Place new order
exports.createOrder = async (req, res, next) => {
  try {
    const { items, orderType, deliveryAddress, contactPhone, tableNumber, pointsToRedeem, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Your shopping cart is empty' });
    }

    // Calculate Totals
    let subtotal = 0;
    for (const item of items) {
      subtotal += item.unitPrice * item.quantity;
    }

    const tax = Number((subtotal * 0.08).toFixed(2)); // 8% Cafe Tax
    
    // Redeem Points Calculation (10 points = $1 discount)
    let discount = 0;
    if (pointsToRedeem && pointsToRedeem > 0) {
      const customer = await Customer.findById(req.user._id);
      const pointsAvailable = customer.loyaltyPoints || 0;
      const redeemCount = Math.min(pointsToRedeem, pointsAvailable);
      
      discount = Number((redeemCount * 0.1).toFixed(2)); // $0.10 per point
      customer.loyaltyPoints -= redeemCount;
      await customer.save();
    }

    const total = Number(Math.max(0, subtotal + tax - discount).toFixed(2));

    // Create Order in Database
    const order = await Order.create({
      customerId: req.user._id,
      items,
      orderType,
      subtotal,
      tax,
      discount,
      total,
      paymentStatus: paymentMethod === 'Cash' ? 'Pending' : 'Paid',
      paymentMethod,
      deliveryAddress,
      contactPhone,
      tableNumber,
      pointsRedeemed: pointsToRedeem || 0
    });

    // Create Simulated Payment Record
    const payment = await Payment.create({
      orderId: order._id,
      paymentMethod,
      amount: total,
      status: paymentMethod === 'Cash' ? 'Pending' : 'Completed'
    });

    // Accrue Loyalty Points on order submission (1 point per dollar spent)
    const pointsEarned = Math.floor(total);
    if (pointsEarned > 0) {
      await Customer.findByIdAndUpdate(req.user._id, {
        $inc: { loyaltyPoints: pointsEarned }
      });
    }

    // Deplete Inventory if matching inventory ingredients exist
    for (const item of items) {
      // Find if we have inventory record linked to this menu item
      const stock = await Inventory.findOne({ menuItemId: item.menuItemId });
      if (stock) {
        stock.stockLevel = Math.max(0, stock.stockLevel - item.quantity);
        await stock.save();
      }
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order,
      payment
    });
  } catch (error) {
    next(error);
  }
};

// Customer Order History
exports.getOrderHistory = async (req, res, next) => {
  try {
    const orders = await Order.find({ customerId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

// Get single order details
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customerId', 'name email phone');
      
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Auth validation check: User must own the order OR be admin
    if (order.customerId._id.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// Get all orders (Admin Dashboard View)
exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('customerId', 'name email phone')
      .sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

// Update order status (Admin Workflow Orchestrator)
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status, paymentStatus } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (status) order.status = status;
    if (paymentStatus) {
      order.paymentStatus = paymentStatus;
      // Also update the simulated payment record state
      await Payment.findOneAndUpdate({ orderId: order._id }, { status: paymentStatus === 'Paid' ? 'Completed' : 'Pending' });
    }

    await order.save();
    res.json({ success: true, message: 'Order status updated successfully', order });
  } catch (error) {
    next(error);
  }
};
