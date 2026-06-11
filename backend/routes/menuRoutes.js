// backend/routes/menuRoutes.js
const express = require('express');
const router = express.Router();
const Menu = require('../models/Menu');

// ========== GET /api/menu - جيب جميع الأطباق ==========
router.get('/', async (req, res) => {
  try {
    const allFoods = await Menu.find();  // جيب الكل من قاعدة البيانات
    res.status(200).json({
      success: true,
      count: allFoods.length,
      data: allFoods
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'مشكل فجلب الأطباق',
      error: error.message
    });
  }
});

// ========== POST /api/menu - أضف طبق جديد ==========
router.post('/', async (req, res) => {
  try {
    const newFood = await Menu.create(req.body);
    res.status(201).json({
      success: true,
      data: newFood
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'مشكل فإضافة الطبق',
      error: error.message
    });
  }
});

// ========== DELETE /api/menu/:id - حيد طبق ==========
router.delete('/:id', async (req, res) => {
  try {
    const deletedFood = await Menu.findByIdAndDelete(req.params.id);
    
    if (!deletedFood) {
      return res.status(404).json({
        success: false,
        message: 'الطبق ما موجودش'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'الطبق تم حذفه',
      data: deletedFood
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'مشكل فحذف الطبق',
      error: error.message
    });
  }
});

module.exports = router;