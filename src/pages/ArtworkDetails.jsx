import React from 'react';
import './ArtworkDetails.css';

const ArtworkDetails = () => {
  return (
    <div className="artwork-details">
      <div className="details-container">
        <div className="artwork-display">
          <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200" alt="Starry Night" className="artwork-main-image" />
        </div>

        <div className="artwork-metadata">
          <h1 className="details-title">Starry Night</h1>
          <p className="details-artist">Vincent van Gogh</p>
          <p className="details-year">1889</p>
          <p className="details-price">$5,000</p>
          
          <button className="purchase-btn">Add to Cart</button>

          <div className="details-section">
            <h3>About This Artwork</h3>
            <p>The Starry Night is an oil-on-canvas painting by Dutch Post-Impressionist painter Vincent van Gogh. Painted in June 1889, it depicts the view from the east-facing window of his asylum room at Saint-Rémy-de-Provence.</p>
          </div>

          <div className="details-section">
            <h3>Cultural Context</h3>
            <p>This masterpiece represents van Gogh's unique vision of the night sky, combining observation with imagination. The swirling patterns and vibrant colors have made it one of the most recognized paintings in modern culture.</p>
          </div>

          <div className="details-section">
            <h3>Artist Information</h3>
            <p>Vincent van Gogh (1853-1890) was a Dutch Post-Impressionist painter who is among the most famous and influential figures in Western art history.</p>
          </div>
        </div>
      </div>

      <div className="related-works">
        <h2>Related Artworks</h2>
        <div className="related-grid">
          <div className="related-card">
            <img src="https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=600" alt="Water Lilies" />
            <p>Water Lilies</p>
          </div>
          <div className="related-card">
            <img src="https://images.unsplash.com/photo-1578926078164-61a39d3a4f4e?w=600" alt="Sunflowers" />
            <p>Sunflowers</p>
          </div>
          <div className="related-card">
            <img src="https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600" alt="Café Terrace" />
            <p>Café Terrace at Night</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkDetails;
