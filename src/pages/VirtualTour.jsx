import React from 'react';
import './VirtualTour.css';

const VirtualTour = () => {
  return (
    <div className="virtual-tour">
      <div className="tour-header">
        <h1>Virtual Gallery Tour</h1>
        <p>Experience our galleries from anywhere in the world</p>
      </div>

      <div className="tour-viewer">
        <img src="https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=1400" alt="Virtual Tour" className="tour-image" />
        <div className="tour-controls">
          <button className="control-btn">← Previous Room</button>
          <button className="control-btn">Next Room →</button>
        </div>
      </div>

      <div className="tour-galleries">
        <h2>Available Galleries</h2>
        <div className="galleries-grid">
          <div className="gallery-card">
            <img src="https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=600" alt="Impressionism Gallery" className="gallery-thumb" />
            <h3>Impressionism</h3>
            <p>Explore works by Monet, Renoir, and Degas</p>
          </div>
          <div className="gallery-card">
            <img src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600" alt="Modern Art Gallery" className="gallery-thumb" />
            <h3>Modern Art</h3>
            <p>Discover 20th century masterpieces</p>
          </div>
          <div className="gallery-card">
            <img src="https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=600" alt="Renaissance Gallery" className="gallery-thumb" />
            <h3>Renaissance</h3>
            <p>Journey through classical art</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTour;
