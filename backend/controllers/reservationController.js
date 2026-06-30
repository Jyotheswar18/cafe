// reservationController.js - Handle table bookings, history, cancellations, and admin oversight
const Reservation = require('../models/Reservation');

// Book a table
exports.createReservation = async (req, res, next) => {
  try {
    const { date, timeSlot, guestCount, specialRequests } = req.body;

    if (!date || !timeSlot || !guestCount) {
      return res.status(400).json({ success: false, message: 'Please specify date, time slot, and guest count' });
    }

    // Dynamic table allocation simulation
    const tableNumber = Math.floor(Math.random() * 20) + 1;

    const reservation = await Reservation.create({
      customerId: req.user._id,
      date,
      timeSlot,
      guestCount,
      tableNumber,
      specialRequests,
      status: 'Booked'
    });

    res.status(201).json({
      success: true,
      message: 'Table reserved successfully',
      reservation
    });
  } catch (error) {
    next(error);
  }
};

// Customer Reservation History
exports.getReservationHistory = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({ customerId: req.user._id }).sort({ date: -1 });
    res.json({ success: true, reservations });
  } catch (error) {
    next(error);
  }
};

// Cancel Reservation (Customer Workflow)
exports.cancelReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    
    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation details not found' });
    }

    // Authenticated user can cancel only their own reservation unless Admin
    if (reservation.customerId.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    reservation.status = 'Cancelled';
    await reservation.save();

    res.json({ success: true, message: 'Table reservation cancelled successfully', reservation });
  } catch (error) {
    next(error);
  }
};

// Get all reservations (Admin View)
exports.getAllReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find()
      .populate('customerId', 'name email phone')
      .sort({ date: -1 });
    res.json({ success: true, reservations });
  } catch (error) {
    next(error);
  }
};

// Update booking status directly (Admin Workflow)
exports.updateReservationStatus = async (req, res, next) => {
  try {
    const { status, tableNumber } = req.body;
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation details not found' });
    }

    if (status) reservation.status = status;
    if (tableNumber) reservation.tableNumber = tableNumber;

    await reservation.save();
    res.json({ success: true, message: 'Reservation updated successfully', reservation });
  } catch (error) {
    next(error);
  }
};
