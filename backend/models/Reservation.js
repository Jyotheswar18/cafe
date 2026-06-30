// Reservation.js - Table Booking Database Schema
const mongoose = require('mongoose');

const ReservationSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  date: {
    type: Date,
    required: [true, 'Please provide booking date']
  },
  timeSlot: {
    type: String,
    required: [true, 'Please provide booking time slot'],
    trim: true
  },
  guestCount: {
    type: Number,
    required: [true, 'Please provide guest count'],
    min: [1, 'Must book for at least 1 guest']
  },
  tableNumber: {
    type: Number,
    default: 1
  },
  status: {
    type: String,
    enum: ['Booked', 'Cancelled', 'Completed'],
    default: 'Booked'
  },
  specialRequests: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Reservation', ReservationSchema);
