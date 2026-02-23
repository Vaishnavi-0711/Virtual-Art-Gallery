import React from 'react';
import './ArtworkCard.css';

const ArtworkCard = ({ title, artist, price, image }) => {
  return (
    <div className="artwork-card">
      <div className="artwork-image">
        {image ? (
          <img src={image} alt={title} />
        ) : (
          <div className="artwork-placeholder">{title}</div>
        )}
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
