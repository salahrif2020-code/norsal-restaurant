// backend/seedData.js - بيانات تجريبية للمطعم
const mongoose = require('mongoose');
const Menu = require('./models/Menu');

const sampleFoods = [
  {
    name: "مشكل الحوت المشوي",
    description: "سردين، ميرلان، كلامار مشويين عالفحم مع توابل مغربية",
    price: 120,
    category: "main",
    seafoodType: "grilled",
    fishName: "مشكل",
    isSpecial: true
  },
  {
    name: "طاجين الحوت بالشرمولة",
    description: "طاجين حوت مع شرمولة مغربية أصلية، يقدم مع خبز",
    price: 95,
    category: "main",
    seafoodType: "tagine",
    fishName: "merluza",
    isSpecial: true
  },
  {
    name: "مقلي الحوت",
    description: "سمك مقلي مقرمش مع صلصة حارة",
    price: 75,
    category: "main",
    seafoodType: "fried",
    fishName: "sardine",
    isSpecial: false
  },
  {
    name: "حريرة بالحوت",
    description: "شوربة مغربية تقليدية مع قطع السمك",
    price: 45,
    category: "starter",
    seafoodType: "soup",
    fishName: "mix",
    isSpecial: true
  },
  {
    name: "سلطة البحر المتوسط",
    description: "سلطة طازجة مع كالاماري وروبيان",
    price: 55,
    category: "starter",
    seafoodType: null,
    fishName: "calamar, robyan",
    isSpecial: false
  },
  {
    name: "عصير الليمون بالنعناع",
    description: "عصير مغربي منعش",
    price: 20,
    category: "drink",
    seafoodType: null,
    fishName: "",
    isSpecial: false
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect('mongodb://localhost:27017/restaurant_db');
    console.log('✅ Connecté à MongoDB');
    
    // نحيدو الأطباق القديمة (باش ما يتكرروش)
    await Menu.deleteMany();
    console.log('🗑️ المسح القديم تم');
    
    // نضيفو الأطباق الجدد
    await Menu.insertMany(sampleFoods);
    console.log('✅ تمت إضافة 6 أطباق تجريبية');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ خطأ:', error);
    process.exit(1);
  }
}

seedDatabase();