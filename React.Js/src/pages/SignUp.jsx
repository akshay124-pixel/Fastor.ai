import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomKeyboard from '../components/CustomKeyboard';
import '../styles/SignUp.css';

function SignUp() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const navigate = useNavigate();

  const handleKeyPress = (value) => {
    if (value === 'backspace') {
      setPhoneNumber(prev => prev.slice(0, -1));
    } else if (phoneNumber.length < 10) {
      setPhoneNumber(prev => prev + value);
    }
  };

  const handleGetOTP = () => {
    if (phoneNumber.length === 10) {
      navigate('/otp', { state: { phoneNumber: `+91 ${phoneNumber}` } });
    }
  };

  const formatPhoneNumber = (number) => {
    if (!number) return '';
    return number.replace(/(\d{5})/, '$1 ');
  };

  return (
    <div className="signup-container">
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
          <button className="back-button" onClick={() => window.history.back()}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span className="header-title">Signup</span>
        </div>

        {/* Content */}
        <div className="content">
          <h1 className="title">Sign Up to Fastor</h1>
          <p className="subtitle">
            Let us know your mobile number and we will send you an OTP for verification.
          </p>

          {/* Phone Input */}
          <div className="phone-input-container">
            <div className="country-code">+91</div>
            <div className="phone-divider"></div>
            <input
              type="text"
              className="phone-input"
              value={formatPhoneNumber(phoneNumber)}
              placeholder="00000"
              readOnly
            />
          </div>

          {/* Get OTP Button */}
          <button 
            className={`otp-button ${phoneNumber.length === 10 ? 'active' : ''}`}
            onClick={handleGetOTP}
            disabled={phoneNumber.length !== 10}
          >
            Get OTP
          </button>

          <p className="terms-text">
            By clicking, I accept the <span className="link">Terms & Conditions</span> and <span className="link">Privacy Policy</span>
          </p>
        </div>

        {/* Custom Keyboard */}
        <CustomKeyboard onKeyPress={handleKeyPress} />

        {/* Home Indicator */}
        <div className="home-indicator"></div>
      </div>
    </div>
  );
}

export default SignUp;
