// backend/models/Reservation.js
const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true,
    trim: true,
  },
  customerEmail: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,      // كيخلي الإيميل كامل بحروف صغار
  },
  customerPhone: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,         // "19:00", "20:30"
    required: true,
  },
  numberOfGuests: {
    type: Number,
    required: true,
    min: 1,
    max: 20,
  },
  specialRequests: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending',   // الحجز فالانتضار
  },
}, {
  timestamps: true
});

module.exports = mongoose.model('Reservation', reservationSchema);