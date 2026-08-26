import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');

  const bestSellers = [
    { id: 1, name: 'Spicy Pizza', image: '🍕', price: 15.00 },
    { id: 2, name: 'Burger Delight', image: '🍔', price: 12.00 },
    { id: 3, name: 'Pasta Special', image: '🍝', price: 18.00 },
    { id: 4, name: 'Fresh Salad', image: '🥗', price: 10.00 }
  ];

  const popularItems = [
    {
      id: 1,
      name: 'Strawberry Shake',
      description: '24 Hour Pre Order',
      price: 20.00,
      image: '🥤',
      inStock: false,
      cancelOrder: true,
      trackDriver: true
    },
    {
      id: 2,
      name: 'Chicken Burger',
      description: '17 Oct, 20:20 pm',
      price: 20.00,
      image: '🍔',
      inStock: true,
      cancelOrder: true,
      trackDriver: true
    }
  ];

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="home-container">
      <div className="phone-screen">
        {/* Status Bar */}
        <div className="status-bar">
          <span className="time">9:41</span>
          <div className="status-icons">
            <span className="signal">📶</span>
            <span className="wifi">📶</span>
            <span className="battery">🔋</span>
          </div>
        </div>

        {/* Header */}
        <div className="home-header">
          <div className="header-top">
            <span className="current-location-label">Current Location</span>
            <div className="header-actions">
              <button className="icon-button phone">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92V19.92C22 20.49 21.54 20.95 20.97 20.92C10.05 20.16 3.84 13.95 3.08 3.03C3.05 2.46 3.51 2 4.08 2H7.08C7.65 2 8.12 2.47 8.12 3.04C8.19 5.07 8.56 7.03 9.2 8.88C9.36 9.34 9.23 9.85 8.88 10.2L7.13 11.95C8.75 15.18 11.82 18.25 15.05 19.87L16.8 18.12C17.15 17.77 17.66 17.64 18.12 17.8C19.97 18.44 21.93 18.81 23.96 18.88C24.53 18.88 25 19.35 25 19.92Z" fill="#FF6B35"/>
                </svg>
              </button>
              <button className="icon-button message">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="2" fill="#4A90E2"/>
                  <path d="M3 7L12 13L21 7" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          </div>
          <div className="location-name">
            <h2>Model Town, New Delhi</h2>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6L8 10L12 6" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="user-name">Karan</div>
        </div>

        {/* Scrollable Content */}
        <div className="home-content">
          {/* Best Seller Section */}
          <section className="best-seller-section">
            <h3 className="section-title">Best Seller</h3>
            <div className="best-seller-carousel">
              {bestSellers.map(item => (
                <div 
                  key={item.id} 
                  className="best-seller-item"
                  onClick={() => handleProductClick(item.id)}
                >
                  <div className="best-seller-image">
                    <span className="food-emoji">{item.image}</span>
                    <div className="discount-badge">20% OFF</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Promotional Banner */}
          <section className="promo-section">
            <div className="promo-banner">
              <div className="promo-content">
                <h3>Experience our</h3>
                <h3>delicious new dish</h3>
                <div className="promo-discount">30% OFF</div>
              </div>
              <div className="promo-image">
                <span className="pizza-emoji">🍕</span>
              </div>
            </div>
          </section>

          {/* Popular Items Section */}
          <section className="popular-items-section">
            <h3 className="section-title">Popular Items</h3>
            <div className="popular-items-list">
              {popularItems.map(item => (
                <div 
                  key={item.id} 
                  className="popular-item"
                  onClick={() => handleProductClick(item.id)}
                >
                  <div className="item-image">
                    <span className="item-emoji">{item.image}</span>
                  </div>
                  <div className="item-details">
                    <h4 className="item-name">{item.name}</h4>
                    <p className="item-description">{item.description}</p>
                    <div className="item-footer">
                      <span className="item-price">₹{item.price.toFixed(2)}</span>
                      <div className="item-actions">
                        {item.cancelOrder && (
                          <button className="action-badge cancel">Cancel Order</button>
                        )}
                        {item.trackDriver && (
                          <button className="action-badge track">Track Driver</button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Bottom Navigation Bar */}
        <div className="bottom-nav">
          <div className="home-indicator"></div>
        </div>
      </div>
    </div>
  );
}

export default Home;
