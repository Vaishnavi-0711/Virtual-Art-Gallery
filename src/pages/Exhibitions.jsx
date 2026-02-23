import React from 'react';
import './Exhibitions.css';

const Exhibitions = () => {
  const exhibitions = [
    {
      id: 1,
      title: 'Impressionism Masters',
      description: 'A curated collection of impressionist masterpieces from Monet, Renoir, and Degas',
      artworks: 12,
      curator: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800'
    },
    {
      id: 2,
      title: 'Modern Perspectives',
      description: 'Contemporary art from emerging artists exploring new mediums and techniques',
      artworks: 18,
      curator: 'Michael Chen',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800'
    },
    {
      id: 3,
      title: 'Renaissance Revival',
      description: 'Journey through classical art and rediscover the masters of the Renaissance period',
      artworks: 15,
      curator: 'Elena Martinez',
      image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=800'
    },
    {
      id: 4,
      title: 'Abstract Expressions',
      description: 'Bold colors and dynamic forms in this celebration of abstract expressionism',
      artworks: 20,
      curator: 'David Williams',
      image: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=800'
    }
  ];

  return (
    <div className="exhibitions-page">
      <div className="exhibitions-header">
        <h1>Curated Exhibitions</h1>
        <p>Explore our carefully curated collections and thematic exhibitions</p>
      </div>

      <div className="exhibitions-grid">
        {exhibitions.map(exhibition => (
          <div key={exhibition.id} className="exhibition-card">
            <img src={exhibition.image} alt={exhibition.title} className="exhibition-image" />
            <div className="exhibition-content">
              <h3>{exhibition.title}</h3>
              <p>{exhibition.description}</p>
              <div className="exhibition-details">
                <span>{exhibition.artworks} Artworks</span>
                <span>•</span>
                <span>Curated by {exhibition.curator}</span>
              </div>
              <button className="view-btn">View Exhibition</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Exhibitions;
