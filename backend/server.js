// backend/server.js
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// ========== قائمة الأطباق الجديدة ==========
const menuItems = [
  // ========== 1. SEAFOOD (مأكولات بحرية) ==========
  {
    _id: "1",
    name_fr: "Saumon Grillé",
    name_ar: "سلمون مشوي",
    description_fr: "Filet de saumon grillé, légumes vapeur, sauce citronnée",
    description_ar: "فيليه سلمون مشوي، خضار على البخار، صوص ليمون",
    price: 145,
    category: "seafood",
    image: "https://images.pexels.com/photos/46239/salmon-dish-food-meal-46239.jpeg?w=500"
  },
  {
  _id: "2",
    name_fr: "Tajine de Poisson à la Chermoula",
    name_ar: "طاجين الحوت بالشرمولة",
    description_fr: "Tajine traditionnel avec merluza, chermoula maison",
    description_ar: "طاجين تقليدي مع ميرلانزا، شرمولة منزلية",
    price: 95,
    category: "seafood",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1nB8B2MLdI5X0xg1DqwqKDPfXQcOD-rBmaA&s"
  },
  {
   _id: "3",
    name_fr: "Assortiment de Poissons Grillés",
    name_ar: "مشكل الحوت المشوي",
    description_fr: "Sardines, merluza, calamars grillés aux épices marocaines",
    description_ar: "سردين، ميرلانزا، كلامار مشوي مع توابل مغربية",
    price: 120,
    category: "seafood",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFg0AX-bhvrmnOarm7QavaytUyr_Z2S3P5Pg&s"
  },
  
  {
    _id: "5",
    name_fr: "Thon à la Plancha",
    name_ar: "تونة مشوية",
    description_fr: "Dos de thon grillé, sauce soja-miel",
    description_ar: "فيليه تونة مشوي، صوص صويا-عسل",
    price: 135,
    category: "seafood",
    image: "https://media.ouest-france.fr/v1/pictures/MjAyMjA1ZDA3NzJhMDFjZDkzZjVmNWQ0ZTMzZmJjYTk5MGRlNzY?width=1260&height=708&focuspoint=48%2C50&cropresize=1&client_id=bpeditorial&sign=8ccd945ba9c9ec30ee6e815ceb670c1e4a13e78ee8b109b79879141b03c5301a"
  },
  {
    _id: "6",
    name_fr: "Calamars Frits",
    name_ar: "كالاماري مقلي",
    description_fr: "Anneaux de calamar panés et frits, sauce tartare",
    description_ar: "حلقات كالاماري مقلية، صوص تارتار",
    price: 70,
    category: "seafood",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9XZXMBGxu5dPR-Tfag5dr2zPph0oZ8yA2TA&s"
  },

  // ========== 2. PIZZA (بيتزا) ==========
  {
      _id: "7",
    name_fr: "Pizza Margherita",
    name_ar: "بيتزا مارجريتا",
    description_fr: "Sauce tomate, mozzarella, basilic frais",
    description_ar: "صلصة طماطم، موزاريلا، ريحان طازج",
    price: 55,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop"
  },
  {
      _id: "8",
    name_fr: "Pizza Pepperoni",
    name_ar: "بيتزا بيبروني",
    description_fr: "Sauce tomate, mozzarella, pepperoni épicé",
    description_ar: "صلصة طماطم، موزاريلا، بيبروني حار",
    price: 75,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    _id: "9",
    name_fr: "Pizza Fruits de Mer",
    name_ar: "بيتزا مأكولات البحر",
    description_fr: "Sauce tomate, crevettes, calamars, moules",
    description_ar: "صلصة طماطم، روبيان، كالاماري، محار",
    price: 95,
    category: "pizza",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi6HoLerIb1M-8B8Kb39S3OEv2yIC6F0zErA&s"
  },

  // ========== 3. BURGER (برغر) ==========
  {
     _id: "10",
    name_fr: "Classic Beef Burger",
    name_ar: "برغر كلاسيك",
    description_fr: "Steak haché, salade, tomate, oignon, sauce burger",
    description_ar: "ستيك مفروم، خس، طماطم، بصل، صوص برغر",
    price: 65,
    category: "burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop"
  },
  {
   _id: "11",
    name_fr: "Double Cheese Burger",
    name_ar: "برغر جبنة دابل",
    description_fr: "Double steak, double cheddar, bacon, sauce spéciale",
    description_ar: "ستيك مزدوج، جبنة شيدر مزدوجة، بكون، صوص خاص",
    price: 85,
    category: "burger",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop"
  },
  {
    _id: "12",
    name_fr: "Chicken Burger",
    name_ar: "برغر دجاج",
    description_fr: "Filet de poulet pané, salade, sauce blanche",
    description_ar: "فيليه دجاج مقلي، خس، صوص أبيض",
    price: 60,
    category: "burger",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=1200&auto=format&fit=crop"
  },


  // ========== 4. TACOS (تاكوس) ==========
  {
    _id: "13",
    name_fr: "Tacos Viande Hachée",
    name_ar: "تاكوس لحم مفروم",
    description_fr: "Viande hachée, fromage, sauce blanche, frites",
    description_ar: "لحم مفروم، جبنة، صوص أبيض، بطاطس مقلية",
    price: 55,
    category: "tacos",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZrwV2uHD0J7DnW3eiwr0dH3JmYGJsp22ThA&s"
  },
  {
    _id: "14",
    name_fr: "Tacos Poulet",
    name_ar: "تاكوس دجاج",
    description_fr: "Poulet grillé, fromage, sauce algérienne, frites",
    description_ar: "دجاج مشوي، جبنة، صوص جزائرية، بطاطس مقلية",
    price: 50,
    category: "tacos",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR27jgA7gs8qAH9zj8a7ofEFLknoLeaD0UzA&s"
  },
  {
    _id: "15",
    name_fr: "Tacos Mixte",
    name_ar: "تاكوس ميكس",
    description_fr: "Viande + poulet, double fromage, sauce andalouse",
    description_ar: "لحم + دجاج، جبنة مزدوجة، صوص أندلسية",
    price: 75,
    category: "tacos",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkb2a5BD2tdxK7xK4wi1NvXBVaExnw1Tg8hg&s"
  },

  // ========== 5. CRÊPES (كريب) ==========
  {
    _id: "16",
    name_fr: "Crêpe Nutella",
    name_ar: "كريب نوتيلا",
    description_fr: "Crêpe garnie de Nutella, banane, chantilly",
    description_ar: "كريب محشي نوتيلا، موز، كريمة شانتيه",
    price: 35,
    category: "crepe",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxkAIXh6RH5N7v8y6wivJnC8APpswTgZoAIA&s"
  },
  {
    _id: "17",
    name_fr: "Crêpe Sucrée",
    name_ar: "كريب حلو",
    description_fr: "Crêpe au sucre, citron, miel",
    description_ar: "كريب بسكر، ليمون، عسل",
    price: 25,
    category: "crepe",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT46FHRqBSeDiFsXi_d3LjJsG9qR1eCsV-dkw&s"
  },
  {
    _id: "18",
    name_fr: "Crêpe Salée",
    name_ar: "كريب مالح",
    description_fr: "Crêpe au fromage, jambon, œuf",
    description_ar: "كريب بالجبنة، جامون، بيض",
    price: 45,
    category: "crepe",
    image: "https://cache.magicmaman.com/data/photo/w1000_c18/6z/3770617-freepik-timolina.jpg"
  },

  // ========== 6. BOISSONS (مشروبات) ==========
  {
    _id: "19",
    name_fr: "Jus d'Orange Frais",
    name_ar: "عصير برتقال طازج",
    description_fr: "Jus d'orange pressé minute",
    description_ar: "عصير برتقال عصرة طازجة",
    price: 20,
    category: "drink",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVZO4DN9RXh_UuG3U7oO74g-HSVGP-WHRhSw&s"
  },
  {
    _id: "20",
    name_fr: "Jus de Citron à la Menthe",
    name_ar: "عصير الليمون بالنعناع",
    description_fr: "Jus frais de citron, menthe marocaine",
    description_ar: "عصير ليمون طازج، نعناع مغربي",
    price: 25,
    category: "drink",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVJiYoX5jozIQK2dVgiIIye2NxVIeGCCSTJw&s"
  },
  {
    _id: "21",
    name_fr: "Thé à la Menthe",
    name_ar: "أتاي بالنعناع",
    description_fr: "Thé vert marocain traditionnel",
    description_ar: "شاي أخضر مغربي تقليدي",
    price: 15,
    category: "drink",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGMR86AKHnGlHCZppsK1CRB2mjQDcC_1yUVQ&s"
  },
  {
    _id: "22",
    name_fr: "Coca-Cola",
    name_ar: "كوكا كولا",
    description_fr: "Canette 33cl bien fraîche",
    description_ar: "قارورة 33cl مثلجة",
    price: 12,
    category: "drink",
    image: "https://thfvnext.bing.com/th?q=Coca-Cola+Fond+Ecran&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.3&pid=InlineBlock&rm=3&mkt=en-XA&cc=MA&setlang=fr&adlt=strict&t=1&mw=247"
  },

  // ========== 7. DESSERTS (حلويات) ==========
  {
     _id: "74",
    name_fr: "Tiramisu",
    name_ar: "تيراميسو",
    description_fr: "Dessert italien au café et mascarpone",
    description_ar: "حلوى إيطالية بالقهوة والمسكربون",
    price: 40,
    category: "dessert",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1200&auto=format&fit=crop"
  },
  {
    _id: "24",
    name_fr: "Salade de Fruits Frais",
    name_ar: "سلطة فواكه طازجة",
    description_fr: "Mélange de fruits de saison",
    description_ar: "مشكل فواكه موسمية",
    price: 40,
    category: "dessert",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=1200&auto=format&fit=crop"
  },

];

// حجوزات مؤقتة
let reservations = [];

// ========== API Routes ==========
app.get('/api/menu', (req, res) => {
  const { category } = req.query;
  let filteredItems = menuItems;
  
  if (category && category !== 'all') {
    filteredItems = menuItems.filter(item => item.category === category);
  }
  
  res.json({
    success: true,
    count: filteredItems.length,
    data: filteredItems
  });
});

app.post('/api/menu', (req, res) => {
  const newFood = {
    _id: String(menuItems.length + 1),
    ...req.body
  };
  menuItems.push(newFood);
  res.status(201).json({ success: true, data: newFood });
});

app.delete('/api/menu/:id', (req, res) => {
  const index = menuItems.findIndex(item => item._id === req.params.id);
  if (index !== -1) {
    menuItems.splice(index, 1);
    res.json({ success: true, message: 'تم حذف الطبق' });
  } else {
    res.status(404).json({ success: false, message: 'الطبق ما موجودش' });
  }
});

app.get('/api/reservations', (req, res) => {
  res.json({ success: true, count: reservations.length, data: reservations });
});

app.post('/api/reservations', (req, res) => {
  const newReservation = {
    _id: String(reservations.length + 1),
    ...req.body,
    createdAt: new Date()
  };
  reservations.push(newReservation);
  res.status(201).json({ success: true, data: newReservation });
});

app.delete('/api/reservations/:id', (req, res) => {
  const index = reservations.findIndex(r => r._id === req.params.id);
  if (index !== -1) {
    reservations.splice(index, 1);
    res.json({ success: true, message: 'تم حذف الحجز' });
  } else {
    res.status(404).json({ success: false, message: 'الحجز ما موجودش' });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'Bienvenue au restaurant NORSAL API!' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur sur http://localhost:${PORT}`);
  console.log(`📝 Menu: ${menuItems.length} plats disponibles`);
});