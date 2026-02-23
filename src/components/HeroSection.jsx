import React from 'react';
import './HeroSection.css';

const HeroSection = ({ onNavigate }) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Explore Art & Culture</h1>
        <p className="hero-subtitle">Discover masterpieces from around the world</p>
        <button className="hero-btn" onClick={() => onNavigate('gallery')}>Start Exploring</button>
      </div>
      <div className="hero-image">
        <img src="https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=1200" alt="Featured Artwork" />
      </div>
    </section>
  );
};

export default HeroSection;
