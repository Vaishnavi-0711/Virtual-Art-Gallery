import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo" onClick={() => handleClick('home')}>Virtual Art Gallery</div>
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <span onClick={() => handleClick('home')} className="nav-link">Home</span>
          <span onClick={() => handleClick('gallery')} className="nav-link">Gallery</span>
          <span onClick={() => handleClick('tour')} className="nav-link">Virtual Tour</span>
          <span onClick={() => handleClick('exhibitions')} className="nav-link">Exhibitions</span>
          <span onClick={() => handleClick('login')} className="nav-link nav-login">Sign In</span>
        </div>
        <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
