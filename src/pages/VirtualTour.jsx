import React, { useState } from 'react';
import BackButton from '../components/BackButton';
import './VirtualTour.css';

const VirtualTour = ({ onNavigate }) => {
  const [selectedGallery, setSelectedGallery] = useState('main');

  const handleGalleryChange = (gallery) => {
    setSelectedGallery(gallery);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const galleries = {
    main: {
      image: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=1400',
      title: 'Main Gallery',
      description: 'Welcome to our virtual art gallery'
    },
    impressionism: {
      image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=1400',
      title: 'Impressionism Gallery',
      description: 'Explore works by Monet, Renoir, and Degas'
    },
    modern: {
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1400',
      title: 'Modern Art Gallery',
      description: 'Discover 20th century masterpieces'
    },
    renaissance: {
      image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=1400',
      title: 'Renaissance Gallery',
      description: 'Journey through classical art'
    },
    sculpture: {
      image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1400',
      title: 'Sculpture Gallery',
      description: 'Explore three-dimensional masterpieces'
    }
  };

  return (
    <div className="virtual-tour">
      <BackButton onNavigate={onNavigate} targetPage="home" label="Back to Home" />
      <div className="tour-header">
        <h1>Virtual Gallery Tour</h1>
        <p>Experience our galleries from anywhere in the world</p>
      </div>

      <div className="tour-viewer">
        <img src={galleries[selectedGallery].image} alt={galleries[selectedGallery].title} className="tour-image" />
        <div className="tour-info">
          <h2>{galleries[selectedGallery].title}</h2>
          <p>{galleries[selectedGallery].description}</p>
        </div>
        <div className="tour-controls">
          <button className="control-btn" onClick={() => handleGalleryChange('main')}>← Main Gallery</button>
          <button className="control-btn" onClick={() => onNavigate('gallery')}>View Artworks →</button>
        </div>
      </div>

      <div className="tour-galleries">
        <h2>Available Galleries</h2>
        <div className="galleries-grid">
          <div className="gallery-card" onClick={() => handleGalleryChange('impressionism')}>
            <img src="https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=600" alt="Impressionism Gallery" className="gallery-thumb" />
            <h3>Impressionism</h3>
            <p>Explore works by Monet, Renoir, and Degas</p>
          </div>
          <div className="gallery-card" onClick={() => handleGalleryChange('modern')}>
            <img src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600" alt="Modern Art Gallery" className="gallery-thumb" />
            <h3>Modern Art</h3>
            <p>Discover 20th century masterpieces</p>
          </div>
          <div className="gallery-card" onClick={() => handleGalleryChange('renaissance')}>
            <img src="https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=600" alt="Renaissance Gallery" className="gallery-thumb" />
            <h3>Renaissance</h3>
            <p>Journey through classical art</p>
          </div>
          <div className="gallery-card" onClick={() => handleGalleryChange('sculpture')}>
            <img src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600" alt="Sculpture Gallery" className="gallery-thumb" />
            <h3>Sculpture Gallery</h3>
            <p>Explore three-dimensional masterpieces</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTour;
