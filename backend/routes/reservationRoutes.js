// backend/routes/reservationRoutes.js
const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');

// ========== POST /api/reservations - أضف حجز جديد ==========
router.post('/', async (req, res) => {
  try {
    const newReservation = await Reservation.create(req.body);
    res.status(201).json({
      success: true,
      data: newReservation
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'مشكل فإضافة الحجز',
      error: error.message
    });
  }
});

// ========== GET /api/reservations - جيب جميع الحجوزات ==========
router.get('/', async (req, res) => {
  try {
    const allReservations = await Reservation.find().sort({ createdAt: -1 }); // الجدد فالأول
    res.status(200).json({
      success: true,
      count: allReservations.length,
      data: allReservations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'مشكل فجلب الحجوزات',
      error: error.message
    });
  }
});

// ========== DELETE /api/reservations/:id - حيد حجز ==========
router.delete('/:id', async (req, res) => {
  try {
    const deletedReservation = await Reservation.findByIdAndDelete(req.params.id);
    
    if (!deletedReservation) {
      return res.status(404).json({
        success: false,
        message: 'الحجز ما موجودش'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'الحجز تم حذفه'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'مشكل فحذف الحجز',
      error: error.message
    });
  }
});

// ========== PATCH /api/reservations/:id/status - بدل الحالة ==========
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const updatedReservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }  // يرجع النسخة المحدثة
    );
    
    if (!updatedReservation) {
      return res.status(404).json({
        success: false,
        message: 'الحجز ما موجودش'
      });
    }
    
    res.status(200).json({
      success: true,
      data: updatedReservation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'مشكل فتحديث الحجز',
      error: error.message
    });
  }
});

module.exports = router;