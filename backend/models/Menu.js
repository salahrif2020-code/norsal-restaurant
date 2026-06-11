// backend/models/Menu.js (النسخة المصححة)
const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  category: {
    type: String,
    required: true,
    enum: ['starter', 'main', 'dessert', 'drink', 'seafood'],  // ضفنا 'seafood'
  },
  seafoodType: {  // هاد الحقل جديد خاص بالحوت
    type: String,
    enum: ['grilled', 'tagine', 'fried', 'soup', 'mixed', null],
    default: null,
  },
  fishName: {  // نوع الحوت (sardine, merluza, calamar, etc)
    type: String,
    default: '',
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/300',
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  isSpecial: {  // الأطباق الخاصة ديال NORSAL
    type: Boolean,
    default: false,
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Menu', menuSchema);