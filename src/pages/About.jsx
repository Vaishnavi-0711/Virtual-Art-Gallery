import React from 'react';
import BackButton from '../components/BackButton';
import './About.css';

const About = ({ onNavigate }) => {
  return (
    <div className="about-page">
      <BackButton onNavigate={onNavigate} targetPage="home" label="Back to Home" />
      <div className="about-header">
        <h1>About Virtual Art Gallery</h1>
        <p>Bringing art and culture to everyone, everywhere</p>
      </div>

      <div className="about-hero">
        <img src="https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=1200" alt="Art Gallery" className="hero-image" />
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Our Mission</h2>
          <p>Virtual Art Gallery is dedicated to making art accessible to everyone. We combine cutting-edge technology with timeless masterpieces to create an immersive digital museum experience that transcends physical boundaries.</p>
        </section>

        <section className="about-section">
          <h2>What We Do</h2>
          <p>We curate and showcase high-resolution artworks from around the world, providing cultural context, historical insights, and virtual tours that bring you closer to the art you love. Our platform serves as both a digital museum and an art marketplace, connecting artists with art enthusiasts globally.</p>
        </section>

        <section className="about-section">
          <h2>Our Vision</h2>
          <p>We envision a world where art and culture are accessible to all, where geographical and economic barriers no longer limit one's ability to experience and appreciate the world's greatest masterpieces.</p>
        </section>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>10,000+</h3>
            <p>Artworks</p>
          </div>
          <div className="stat-card">
            <h3>500+</h3>
            <p>Artists</p>
          </div>
          <div className="stat-card">
            <h3>50+</h3>
            <p>Exhibitions</p>
          </div>
          <div className="stat-card">
            <h3>100K+</h3>
            <p>Visitors</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
