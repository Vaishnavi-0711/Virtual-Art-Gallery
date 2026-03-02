import React from 'react';
import HeroSection from '../components/HeroSection';
import ArtworkCard from '../components/ArtworkCard';
import './Home.css';

const Home = ({ onNavigate }) => {
  const featuredArtworks = [
    { id: 1, title: 'Starry Night', artist: 'Vincent van Gogh', price: 5000, image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800' },
    { id: 2, title: 'The Persistence of Memory', artist: 'Salvador Dalí', price: 4500, image: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800' },
    { id: 3, title: 'Girl with a Pearl Earring', artist: 'Johannes Vermeer', price: 6000, image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800' },
    { id: 4, title: 'The Great Wave', artist: 'Katsushika Hokusai', price: 3500, image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800' },
  ];

  return (
    <div className="home">
      <HeroSection onNavigate={onNavigate} />
      
      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Artworks</h2>
          <p>Curated masterpieces from our collection</p>
        </div>
        <div className="artwork-grid">
          {featuredArtworks.map(artwork => (
            <ArtworkCard key={artwork.id} {...artwork} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Experience Art Like Never Before</h2>
        <p>Take a virtual tour through our immersive galleries</p>
        <button className="cta-btn" onClick={() => onNavigate('tour')}>Start Virtual Tour</button>
      </section>
    </div>
  );
};

export default Home;
