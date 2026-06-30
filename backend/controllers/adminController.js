// adminController.js - Handle administrative reporting, metrics, and customer lists
const Order = require('../models/Order');
const Customer = require('../models/Customer');
const Reservation = require('../models/Reservation');

// Fetch dashboard KPIs
exports.getDashboardSummary = async (req, res, next) => {
  try {
    // Total numbers
    const totalOrdersCount = await Order.countDocuments();
    const totalCustomersCount = await Customer.countDocuments();
    const totalReservationsCount = await Reservation.countDocuments();

    // Sum Completed Order Revenues
    const completedOrders = await Order.find({ status: 'Completed' });
    const totalRevenue = completedOrders.reduce((sum, order) => sum + order.total, 0);

    // Operational counters
    const pendingOrdersCount = await Order.countDocuments({ status: { $in: ['Pending', 'Preparing', 'Ready'] } });
    const pendingReservationsCount = await Reservation.countDocuments({ status: 'Booked' });

    // Recent orders (last 5)
    const recentOrders = await Order.find()
      .populate('customerId', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      summary: {
        totalRevenue: Number(totalRevenue.toFixed(2)),
        ordersCount: totalOrdersCount,
        customersCount: totalCustomersCount,
        reservationsCount: totalReservationsCount,
        pendingOrders: pendingOrdersCount,
        pendingReservations: pendingReservationsCount
      },
      recentOrders
    });
  } catch (error) {
    next(error);
  }
};

// Fetch customer directories (Admin View)
exports.getCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, customers });
  } catch (error) {
    next(error);
  }
};

// Generate Sales Performance Reports
exports.getSalesReport = async (req, res, next) => {
  try {
    // Basic date grouping simulation
    const orders = await Order.find({ status: 'Completed' }).sort({ createdAt: -1 });
    
    // Aggregate by category
    const categoryRevenues = {};
    let totalSales = 0;

    orders.forEach(order => {
      totalSales += order.total;
      order.items.forEach(item => {
        // Since we don't have category in OrderItem directly, we do dummy mapping
        // We'll aggregate by item name
        const itemName = item.name;
        if (!categoryRevenues[itemName]) {
          categoryRevenues[itemName] = { qty: 0, revenue: 0 };
        }
        categoryRevenues[itemName].qty += item.quantity;
        categoryRevenues[itemName].revenue += item.unitPrice * item.quantity;
      });
    });

    res.json({
      success: true,
      report: {
        totalSales: Number(totalSales.toFixed(2)),
        totalCompletedOrders: orders.length,
        itemPerformance: Object.keys(categoryRevenues).map(name => ({
          itemName: name,
          quantitySold: categoryRevenues[name].qty,
          totalRevenue: Number(categoryRevenues[name].revenue.toFixed(2))
        }))
      }
    });
  } catch (error) {
    next(error);
  }
};
