// src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [activeTab, setActiveTab] = useState('menu');
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [newFood, setNewFood] = useState({
    name: '',
    description: '',
    price: '',
    category: 'main'
  });

  const fetchMenu = async () => {
    try {
      const response = await fetch('/api/menu');
      const data = await response.json();
      setMenuItems(data.data || []);
    } catch (error) {
      console.error('Error fetching menu:', error);
    }
  };

  const fetchReservations = async () => {
    try {
      const response = await fetch('/api/reservations');
      const data = await response.json();
      setReservations(data.data || []);
    } catch (error) {
      console.error('Error fetching reservations:', error);
    }
  };

  useEffect(() => {
    fetchMenu();
    fetchReservations();
    setLoading(false);
  }, []);

  const handleDeleteFood = async (id) => {
    if (window.confirm('واش متأكد من حذف هاد الطبق؟')) {
      try {
        const response = await fetch(`/api/menu/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          alert('✅ تم حذف الطبق');
          fetchMenu();
        }
      } catch (error) {
        alert('❌ مشكل فحذف الطبق');
      }
    }
  };

  const handleDeleteReservation = async (id) => {
    if (window.confirm('واش متأكد من حذف هاد الحجز؟')) {
      try {
        const response = await fetch(`/api/reservations/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          alert('✅ تم حذف الحجز');
          fetchReservations();
        }
      } catch (error) {
        alert('❌ مشكل فحذف الحجز');
      }
    }
  };

  const handleAddFood = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/menu', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...newFood,
          price: Number(newFood.price)
        })
      });
      
      if (response.ok) {
        alert('✅ تم إضافة الطبق بنجاح');
        setNewFood({ name: '', description: '', price: '', category: 'main' });
        setShowAddForm(false);
        fetchMenu();
      }
    } catch (error) {
      alert('❌ مشكل فإضافة الطبق');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>جاري التحميل...</div>;
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
      {/* Header */}
     {/* Header مع Logo */}
<div style={{ backgroundColor: '#1E3A8A', color: 'white', padding: '20px' }}>
  <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <img 
  src="/logo.png" 
  alt="NORSAL" 
  style={{ height: '50px' }}
/>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>لوحة التحكم</h1>
          <p style={{ marginTop: '4px', opacity: 0.9, fontSize: '14px' }}>NORSAL Restaurant Al Hoceima</p>
        </div>
      </div>
      <Link 
        to="/" 
        style={{
          backgroundColor: '#D4AF37',
          color: '#1E3A8A',
          padding: '10px 20px',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: 'bold'
        }}
      >
        ← العودة للرئيسية
      </Link>
    </div>
  </div>
</div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 20px' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', borderBottom: '1px solid #e5e7eb', paddingBottom: '16px' }}>
          <button
            onClick={() => setActiveTab('menu')}
            style={{
              padding: '10px 24px',
              borderRadius: '8px',
              fontWeight: 'bold',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: activeTab === 'menu' ? '#1E3A8A' : '#e5e7eb',
              color: activeTab === 'menu' ? 'white' : '#374151'
            }}
          >
            📋 إدارة القائمة
          </button>
          <button
            onClick={() => setActiveTab('reservations')}
            style={{
              padding: '10px 24px',
              borderRadius: '8px',
              fontWeight: 'bold',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: activeTab === 'reservations' ? '#1E3A8A' : '#e5e7eb',
              color: activeTab === 'reservations' ? 'white' : '#374151'
            }}
          >
            📅 الحجوزات ({reservations.length})
          </button>
        </div>

        {/* Menu Tab */}
        {activeTab === 'menu' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1E3A8A', margin: 0 }}>قائمة الطعام</h2>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                style={{
                  backgroundColor: '#16a34a',
                  color: 'white',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                {showAddForm ? '✖ إلغاء' : '+ إضافة طبق جديد'}
              </button>
            </div>

            {showAddForm && (
              <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '24px', marginBottom: '32px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>إضافة طبق جديد</h3>
                <form onSubmit={handleAddFood}>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>اسم الطبق *</label>
                    <input
                      type="text"
                      value={newFood.name}
                      onChange={(e) => setNewFood({...newFood, name: e.target.value})}
                      required
                      style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '8px' }}
                    />
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>الوصف *</label>
                    <textarea
                      value={newFood.description}
                      onChange={(e) => setNewFood({...newFood, description: e.target.value})}
                      required
                      rows="3"
                      style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '8px' }}
                    />
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>السعر (MAD) *</label>
                    <input
                      type="number"
                      value={newFood.price}
                      onChange={(e) => setNewFood({...newFood, price: e.target.value})}
                      required
                      style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '8px' }}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      backgroundColor: '#1E3A8A',
                      color: 'white',
                      padding: '10px 24px',
                      borderRadius: '8px',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    أضف الطبق
                  </button>
                </form>
              </div>
            )}

            {menuItems.map((item) => (
              <div key={item._id} style={{ backgroundColor: 'white', borderRadius: '8px', padding: '16px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <h3 style={{ fontWeight: 'bold', fontSize: '18px', margin: 0 }}>{item.name}</h3>
                  <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '4px' }}>{item.description}</p>
                  <p style={{ color: '#D4AF37', fontWeight: 'bold', marginTop: '4px' }}>{item.price} MAD</p>
                </div>
                <button
                  onClick={() => handleDeleteFood(item._id)}
                  style={{
                    backgroundColor: '#dc2626',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  حذف
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Reservations Tab */}
        {activeTab === 'reservations' && (
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1E3A8A', marginBottom: '24px' }}>
              قائمة الحجوزات ({reservations.length})
            </h2>
            
            {reservations.length === 0 ? (
              <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '40px', textAlign: 'center', color: '#6b7280' }}>
                مازال مافيه حتى حجز
              </div>
            ) : (
              reservations.map((res) => (
                <div key={res._id} style={{ backgroundColor: 'white', borderRadius: '8px', padding: '16px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <p><strong>الاسم:</strong> {res.customerName}</p>
                      <p><strong>الهاتف:</strong> {res.customerPhone}</p>
                      <p><strong>التاريخ:</strong> {res.date} - {res.time}</p>
                      <p><strong>عدد الأشخاص:</strong> {res.numberOfGuests}</p>
                      {res.specialRequests && <p><strong>طلبات خاصة:</strong> {res.specialRequests}</p>}
                    </div>
                    <button
                      onClick={() => handleDeleteReservation(res._id)}
                      style={{
                        backgroundColor: '#dc2626',
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;