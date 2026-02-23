import React from 'react';
import './Footer.css';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Virtual Art Gallery</h3>
          <p>Explore art and culture from around the world</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <span onClick={() => onNavigate('gallery')} style={{cursor: 'pointer'}}>Gallery</span>
          <span onClick={() => onNavigate('tour')} style={{cursor: 'pointer'}}>Virtual Tour</span>
          <span onClick={() => onNavigate('exhibitions')} style={{cursor: 'pointer'}}>Exhibitions</span>
        </div>
        <div className="footer-section">
          <h4>Connect</h4>
          <span onClick={() => onNavigate('about')} style={{cursor: 'pointer'}}>About Us</span>
          <span onClick={() => onNavigate('contact')} style={{cursor: 'pointer'}}>Contact</span>
          <span onClick={() => onNavigate('privacy')} style={{cursor: 'pointer'}}>Privacy Policy</span>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Virtual Art Gallery. FSAD-PS16</p>
      </div>
    </footer>
  );
};

export default Footer;
