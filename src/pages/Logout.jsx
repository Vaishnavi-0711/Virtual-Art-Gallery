import React, { useEffect } from 'react';
import './Logout.css';

const Logout = ({ onNavigate }) => {
  useEffect(() => {
    // Simulate logout process
    const timer = setTimeout(() => {
      onNavigate('home');
    }, 3000);
    return () => clearTimeout(timer);
  }, [onNavigate]);

  return (
    <div className="logout-page">
      <div className="logout-container">
        <div className="logout-icon">✓</div>
        <h1>Successfully Logged Out</h1>
        <p>Thank you for visiting Virtual Art Gallery</p>
        <p className="redirect-text">Redirecting to home page...</p>
        <button className="home-btn" onClick={() => onNavigate('home')}>
          Go to Home Now
        </button>
      </div>
    </div>
  );
};

export default Logout;
