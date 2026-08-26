import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../styles/ProductDetail.css';

function ProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [quantity, setQuantity] = useState(3);
  const [selectedPortion, setSelectedPortion] = useState('Personal (4 Slices)');

  const product = {
    id: id,
    name: 'Delicious Pizza',
    price: 14.00,
    image: '🍕',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    portions: [
      { name: 'Personal (4 Slices)', price: 50.00 },
      { name: 'Medium (8 Slices)', price: 75.00 },
      { name: 'Familee (10 Slices)', price: 95.00 },
      { name: 'Jumbo (12 Slices)', price: 120.00 }
    ]
  };

  const handleQuantityChange = (operation) => {
    if (operation === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    } else if (operation === 'increase') {
      setQuantity(prev => prev + 1);
    }
  };

  const handleAddToCart = () => {
    // Add to cart logic here
    alert(`Added ${quantity} ${selectedPortion} to cart!`);
  };

  return (
    <div className="product-detail-container">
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
        <div className="header">
          <button className="back-button" onClick={() => navigate(-1)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span className="header-title">Signup</span>
        </div>

        {/* Scrollable Content */}
        <div className="product-content">
          {/* Product Image */}
          <div className="product-image-container">
            <div className="product-image-large">
              <span className="product-emoji">🍕</span>
            </div>
          </div>

          {/* Price and Quantity */}
          <div className="price-quantity-section">
            <div className="price-display">₹{product.price.toFixed(2)}</div>
            <div className="quantity-controls">
              <button 
                className="quantity-btn decrease"
                onClick={() => handleQuantityChange('decrease')}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="9" fill="#FF6B35"/>
                  <path d="M6 10H14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <span className="quantity-display">{quantity}</span>
              <button 
                className="quantity-btn increase"
                onClick={() => handleQuantityChange('increase')}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="9" fill="#FF6B35"/>
                  <path d="M10 6V14M6 10H14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Product Description */}
          <div className="product-description">
            <h2 className="product-name">Lorem ipsum dolor sit amet</h2>
            <p className="product-text">{product.description}</p>
          </div>

          {/* Personal Portion Section */}
          <div className="portion-section">
            <h3 className="portion-title">Personal portion</h3>
            <div className="portion-options">
              {product.portions.map((portion, index) => (
                <div 
                  key={index}
                  className={`portion-option ${selectedPortion === portion.name ? 'selected' : ''}`}
                  onClick={() => setSelectedPortion(portion.name)}
                >
                  <div className="portion-info">
                    <span className="portion-name">{portion.name}</span>
                  </div>
                  <div className="portion-price-container">
                    <span className="portion-price">₹{portion.price.toFixed(2)}</span>
                    <button className={`portion-radio ${selectedPortion === portion.name ? 'checked' : ''}`}>
                      {selectedPortion === portion.name && (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <circle cx="6" cy="6" r="6" fill="#FF6B35"/>
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button className="add-to-cart-button" onClick={handleAddToCart}>
            Add to cart
          </button>
        </div>

        {/* Bottom Navigation Bar */}
        <div className="bottom-nav">
          <div className="home-indicator"></div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
