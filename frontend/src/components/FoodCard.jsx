// src/components/FoodCard.jsx
import React from 'react';

const FoodCard = ({ food, language = 'ar' }) => {
  const isFrench = language === 'fr';
  
  const handleOrder = () => {
    const itemName = isFrench ? food.name_fr : food.name_ar;
    const msg = isFrench 
      ? `✅ Ajouté au panier: ${itemName}\n\nPrix: ${food.price} MAD\n\nPour confirmer, veuillez nous contacter`
      : `✅ تم إضافة "${itemName}" إلى السلة!\n\nالسعر: ${food.price} MAD\n\nللتأكيد الرجاء الاتصال بنا`;
    alert(msg);
  };

  const imageUrl = food.image || 'https://images.pexels.com/photos/16125056/pexels-photo-16125056.jpeg?w=500';

  return (
    <div className="food-card" style={{
      backgroundColor: 'white',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{
        height: '220px',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#1E3A8A'
      }}>
        <img 
          src={imageUrl}
          alt={isFrench ? food.name_fr : food.name_ar}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          onError={(e) => {
            e.target.src = 'https://images.pexels.com/photos/16125056/pexels-photo-16125056.jpeg?w=500';
          }}
        />
        <div style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          backgroundColor: '#D4AF37',
          color: '#1F2937',
          padding: '5px 12px',
          borderRadius: '25px',
          fontWeight: 'bold',
          fontSize: '14px'
        }}>
          {food.price} MAD
        </div>
      </div>
      
      <div style={{ padding: '20px', flex: 1 }}>
        <h3 style={{ 
          fontSize: '18px', 
          fontWeight: 'bold', 
          color: '#1E3A8A', 
          marginBottom: '10px',
          borderRight: '3px solid #D4AF37',
          paddingRight: '12px'
        }}>
          {isFrench ? food.name_fr : food.name_ar}
        </h3>
        
        <p style={{ 
          color: '#6B7280', 
          fontSize: '13px', 
          lineHeight: '1.6',
          marginBottom: '15px',
          minHeight: '60px'
        }}>
          {isFrench ? food.description_fr : food.description_ar}
        </p>
        
        <button
          onClick={handleOrder}
          style={{
            backgroundColor: '#1E3A8A',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '30px',
            cursor: 'pointer',
            width: '100%',
            fontSize: '14px',
            fontWeight: 'bold',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#D4AF37';
            e.currentTarget.style.color = '#1F2937';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#1E3A8A';
            e.currentTarget.style.color = 'white';
          }}
        >
          🐟 {isFrench ? "Commander" : "اطلب الآن"}
        </button>
      </div>
    </div>
  );
};

export default FoodCard;