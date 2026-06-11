// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{ 
      backgroundColor: scrolled ? '#FFFFFF' : 'rgba(255,255,255,0.95)',
      boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.05)',
      padding: scrolled ? '12px 24px' : '16px 24px',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      transition: 'all 0.3s ease'
    }}>
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img 
            src="/logo.png" 
            alt="NORSAL" 
            style={{ height: '50px', width: 'auto' }}
            onError={(e) => e.target.style.display = 'none'}
          />
          <div>
            <span style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '22px', 
              fontWeight: 'bold', 
              color: '#1E3A8A',
              letterSpacing: '1px'
            }}>NORSAL</span>
            <span style={{ 
              fontSize: '10px', 
              color: '#D4AF37', 
              display: 'block',
              letterSpacing: '2px'
            }}>RESTAURANT</span>
          </div>
        </Link>
        
        {/* روابط بالفرنسية */}
        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
          <Link 
            to="/" 
            style={{ 
              color: location.pathname === '/' ? '#D4AF37' : '#1E3A8A', 
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '16px',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = '#D4AF37'}
            onMouseLeave={(e) => e.target.style.color = location.pathname === '/' ? '#D4AF37' : '#1E3A8A'}
          >
            Accueil
          </Link>
          <Link 
            to="/admin" 
            style={{ 
              color: location.pathname === '/admin' ? '#D4AF37' : '#1E3A8A', 
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '16px',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = '#D4AF37'}
            onMouseLeave={(e) => e.target.style.color = location.pathname === '/admin' ? '#D4AF37' : '#1E3A8A'}
          >
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;