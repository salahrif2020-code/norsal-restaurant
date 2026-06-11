// src/App.jsx - نسخة فرنسية
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import FoodCard from './components/FoodCard';
import ReservationForm from './components/ReservationForm';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Tous', icon: '🍽️' },
    { id: 'seafood', name: 'Fruits de Mer', icon: '🐟' },
    { id: 'pizza', name: 'Pizza', icon: '🍕' },
    { id: 'burger', name: 'Burger', icon: '🍔' },
    { id: 'tacos', name: 'Tacos', icon: '🌯' },
    { id: 'crepe', name: 'Crêpes', icon: '🥞' },
    { id: 'drink', name: 'Boissons', icon: '🥤' },
    { id: 'dessert', name: 'Desserts', icon: '🍰' }
  ];

  useEffect(() => {
    fetch('/api/menu')
      .then(response => {
        if (!response.ok) throw new Error('Erreur de connexion au serveur');
        return response.json();
      })
      .then(data => {
        setFoods(data.data || []);
        setFilteredFoods(data.data || []);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const filterByCategory = (category) => {
    setActiveCategory(category);
    if (category === 'all') {
      setFilteredFoods(foods);
    } else {
      setFilteredFoods(foods.filter(food => food.category === category));
    }
  };

  const HomePage = () => (
    <>
      {/* Hero Section */}
     <div
  className="relative h-screen overflow-hidden"
  style={{
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1920&auto=format&fit=crop')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Blur Effect */}
  <div className="absolute inset-0 backdrop-blur-[2px]"></div>

  {/* Content */}
  <div className="relative z-10 container mx-auto px-6 h-full flex items-center justify-center text-white">
    
    <div
      className="text-center max-w-4xl border border-white/20"
      style={{
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(14px)",
        borderRadius: "35px",
        padding: "60px 40px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
      }}
    >
      {/* Logo */}
      <img
        className="mx-auto mb-6"
        style={{
          height: "110px",
          width: "auto",
          filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.5))",
        }}
      />

      {/* Title */}
      <h1
        className="text-6xl md:text-8xl font-extrabold mb-6"
        style={{
          letterSpacing: "8px",
          textShadow: "0 5px 20px rgba(0,0,0,0.6)",
        }}
      >
        NORSAL
      </h1>

      {/* Subtitle */}
      <p className="text-xl md:text-3xl font-light mb-3 tracking-wide text-gray-200">
        Restaurant Marina • Al Hoceima
      </p>

      {/* Location */}
      <p className="text-md md:text-lg mb-8 text-gray-300">
        📍 Marina, Al Hoceima – Maroc
      </p>

      {/* Divider */}
      <div
        className="mx-auto mb-8"
        style={{
          width: "120px",
          height: "4px",
          background:
            "linear-gradient(90deg, transparent, #D4AF37, transparent)",
          borderRadius: "999px",
        }}
      ></div>

      {/* Button */}
      <button
        onClick={() =>
          document
            .getElementById("menu-section")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="transition-all duration-300 hover:scale-105"
        style={{
          background: "linear-gradient(135deg, #D4AF37, #F4D03F)",
          color: "#1E3A8A",
          padding: "16px 40px",
          borderRadius: "999px",
          fontSize: "18px",
          fontWeight: "bold",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 8px 25px rgba(212,175,55,0.4)",
        }}
      >
        Découvrir la carte 🐟
      </button>
    </div>
  </div>
</div>

      {/* About Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#1E3A8A] mb-4">À propos de NORSAL</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            NORSAL est un restaurant spécialisé dans les fruits de mer frais, situé à Al Hoceima dans la magnifique Marina. 
            Nous vous proposons les meilleurs plats de la mer inspirés de la Méditerranée, avec une touche marocaine authentique et une qualité irréprochable.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="text-5xl mb-3">🐟</div>
              <h3 className="font-bold text-lg text-[#1E3A8A]">Poisson frais quotidien</h3>
              <p className="text-gray-500 text-sm">Nous sélectionnons les meilleures espèces</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="text-5xl mb-3">👨‍🍳</div>
              <h3 className="font-bold text-lg text-[#1E3A8A]">Chefs professionnels</h3>
              <p className="text-gray-500 text-sm">Expérience et haute qualité</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="text-5xl mb-3">🌊</div>
              <h3 className="font-bold text-lg text-[#1E3A8A]">Vue magnifique</h3>
              <p className="text-gray-500 text-sm">Sur la plage de Marina Al Hoceima</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div id="menu-section" className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1E3A8A] mb-4">Notre Carte</h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez nos plats de fruits de mer frais et notre cuisine variée
            </p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => filterByCategory(cat.id)}
                style={{
                  backgroundColor: activeCategory === cat.id ? '#1E3A8A' : 'white',
                  color: activeCategory === cat.id ? 'white' : '#1E3A8A',
                  border: activeCategory === cat.id ? 'none' : '1px solid #1E3A8A',
                  padding: '10px 24px',
                  borderRadius: '40px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Menu Items */}
          {loading ? (
            <div className="text-center py-20">Chargement de la carte...</div>
          ) : error ? (
            <div className="text-center text-red-600 py-20">
              <p>Erreur: {error}</p>
              <p>Vérifiez que le serveur est actif sur http://localhost:5000</p>
            </div>
          ) : filteredFoods.length === 0 ? (
            <div className="text-center py-20">Aucun plat dans cette catégorie</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredFoods.map(food => (
                <FoodCard key={food._id} food={food} language="fr" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Special Offer */}
      <div className="bg-gradient-to-r from-[#D4AF37] to-[#E5C158] py-12 my-8">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="text-5xl">🐟</span>
            <h3 className="text-2xl font-bold text-[#0F2A5A] mt-3 mb-2">Offre Spéciale!</h3>
            <p className="text-[#0F2A5A] text-lg mb-4">
              Assortiment de Poissons Grillés + Boisson offerte
            </p>
            <p className="text-[#0F2A5A] font-bold">À 120 MAD au lieu de 150 MAD</p>
            <button className="mt-4 bg-[#0F2A5A] text-white px-6 py-2 rounded-full text-sm">
              Commander maintenant
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-[#1E3A8A]">Avis de nos clients</h3>
            <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-2"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <span className="text-4xl">⭐⭐⭐⭐⭐</span>
              <p className="mt-3 text-gray-600">"Le meilleur poisson que j'ai mangé à Al Hoceima, qualité et assaisonnement parfaits"</p>
              <p className="mt-2 font-bold text-[#1E3A8A]">- Ahmed</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <span className="text-4xl">⭐⭐⭐⭐⭐</span>
              <p className="mt-3 text-gray-600">"La vue est magnifique et le service est excellent, je recommande vivement"</p>
              <p className="mt-2 font-bold text-[#1E3A8A]">- Sarah</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <span className="text-4xl">⭐⭐⭐⭐⭐</span>
              <p className="mt-3 text-gray-600">"Le Tajine de poisson est une merveille, je reviendrai"</p>
              <p className="mt-2 font-bold text-[#1E3A8A]">- Karim</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reservation Section */}
      <div className="bg-gradient-to-r from-[#1E3A8A] to-[#0F2A5A] py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center text-white mb-8">
              <h2 className="text-3xl font-bold mb-2">Réservez votre table</h2>
              <p className="opacity-90">Pour garantir la meilleure table avec vue imprenable</p>
            </div>
            <ReservationForm />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#0F2A5A] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <span className="text-2xl">🐟</span>
                <h3 className="text-xl font-bold">NORSAL</h3>
              </div>
              <p className="text-sm opacity-80">Restaurant de fruits de mer</p>
              <p className="text-sm opacity-80 mt-2">📍Nador- Marina, Al Hoceima</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Horaires d'ouverture</h4>
              <p className="text-sm opacity-80">Lundi - Vendredi: 12:00 - 00:00</p>
              <p className="text-sm opacity-80">Samedi - Dimanche: 13:00 - 00:00</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contactez-nous</h4>
              <p className="text-sm opacity-80">📞 +212 644555191</p>
              <p className="text-sm opacity-80">📧 restaurant@norsal.ma</p>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-70">
            <p>© 2024 NORSAL Restaurant Nador- Marina, Al Hoceima. Tous droits réservés</p>
          </div>
        </div>
      </footer>
    </>
  );

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
}

export default App;