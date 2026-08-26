import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import CustomKeyboard from '../components/CustomKeyboard';
import '../styles/OTPVerification.css';

function OTPVerification() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const navigate = useNavigate();
  const location = useLocation();
  const phoneNumber = location.state?.phoneNumber || '+91 12345 67890';

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleKeyPress = (value) => {
    if (value === 'backspace') {
      const lastFilledIndex = otp.findLastIndex(digit => digit !== '');
      if (lastFilledIndex >= 0) {
        const newOtp = [...otp];
        newOtp[lastFilledIndex] = '';
        setOtp(newOtp);
      }
    } else {
      const firstEmptyIndex = otp.findIndex(digit => digit === '');
      if (firstEmptyIndex >= 0) {
        const newOtp = [...otp];
        newOtp[firstEmptyIndex] = value;
        setOtp(newOtp);

        // Auto submit when all 6 digits are filled
        if (firstEmptyIndex === 5) {
          setTimeout(() => {
            navigate('/home');
          }, 500);
        }
      }
    }
  };

  const handleContinue = () => {
    if (otp.every(digit => digit !== '')) {
      navigate('/home');
    }
  };

  const handleResend = () => {
    if (timer === 0) {
      setTimer(30);
      setOtp(['', '', '', '', '', '']);
    }
  };

  return (
    <div className="otp-container">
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

        {/* Content */}
        <div className="content">
          <h1 className="title">6-digit code</h1>
          <p className="subtitle">
            Please enter the code we've sent to <strong>{phoneNumber}</strong>
          </p>

          {/* OTP Input Boxes */}
          <div className="otp-input-container">
            {otp.map((digit, index) => (
              <div key={index} className={`otp-box ${digit ? 'filled' : ''}`}>
                {digit}
              </div>
            ))}
          </div>

          {/* Resend Code Link */}
          <p className="resend-text">
            I didn't receive a code{' '}
            <span 
              className={`resend-link ${timer === 0 ? 'active' : ''}`}
              onClick={handleResend}
            >
              {timer > 0 ? `(00:${timer.toString().padStart(2, '0')})` : '(00:30)'}
            </span>
          </p>

          {/* Continue Button */}
          <button 
            className={`continue-button ${otp.every(d => d !== '') ? 'active' : ''}`}
            onClick={handleContinue}
            disabled={!otp.every(d => d !== '')}
          >
            Continue
          </button>
        </div>

        {/* Custom Keyboard */}
        <CustomKeyboard onKeyPress={handleKeyPress} />

        {/* Home Indicator */}
        <div className="home-indicator"></div>
      </div>
    </div>
  );
}

export default OTPVerification;
