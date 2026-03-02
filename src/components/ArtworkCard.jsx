import React from 'react';
import './ArtworkCard.css';

const ArtworkCard = ({ title, artist, price, image, onNavigate, category, id }) => {
  const artworkData = { title, artist, price, image, category, id };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (onNavigate) onNavigate('artwork', artworkData);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    if (onNavigate) onNavigate('artwork', artworkData);
  };

  return (
    <div className="artwork-card">
      <div className="artwork-image">
        {image ? (
          <img src={image} alt={title} />
        ) : (
          <div className="artwork-placeholder">{title}</div>
        )}
        <div className="artwork-overlay">
          <button className="cart-btn" onClick={handleAddToCart}>Add to Cart</button>
          <button className="buy-btn" onClick={handleBuyNow}>Buy Now</button>
        </div>
      </div>
      <div className="artwork-info">
        <h3 className="artwork-title">{title}</h3>
        <p className="artwork-artist">{artist}</p>
        {price && <p className="artwork-price">${price}</p>}
      </div>
    </div>
  );
};

export default ArtworkCard;
