import React from 'react';
import './BackButton.css';

const BackButton = ({ onNavigate, targetPage = 'home', label = 'Back' }) => {
  return (
    <button className="back-button" onClick={() => onNavigate(targetPage)}>
      ← {label}
    </button>
  );
};

export default BackButton;
