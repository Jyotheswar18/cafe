// reservationRoutes.js - Route bindings for reservation module
const express = require('express');
const router = express.Router();
const { createReservation, getReservationHistory, cancelReservation, getAllReservations, updateReservationStatus } = require('../controllers/reservationController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', protect, createReservation);
router.get('/history', protect, getReservationHistory);
router.put('/:id/cancel', protect, cancelReservation);
router.get('/admin', protect, adminOnly, getAllReservations);
router.put('/:id/status', protect, adminOnly, updateReservationStatus);

module.exports = router;
