import React, { useState } from 'react';
import './Artists.css';

const Artists = () => {
  const [selectedArtist, setSelectedArtist] = useState(null);

  const artists = [
    {
      id: 1,
      name: 'Vincent van Gogh',
      image: 'https://images.unsplash.com/photo-1578926078164-61a39d3a4f4e?w=600',
      bio: 'Dutch Post-Impressionist painter (1853-1890) who is among the most famous and influential figures in Western art history.',
      style: 'Post-Impressionism',
      artworks: 24,
      nationality: 'Dutch'
    },
    {
      id: 2,
      name: 'Claude Monet',
      image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=600',
      bio: 'French painter and founder of Impressionism (1840-1926), known for his landscape paintings and studies of light.',
      style: 'Impressionism',
      artworks: 32,
      nationality: 'French'
    },
    {
      id: 3,
      name: 'Pablo Picasso',
      image: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=600',
      bio: 'Spanish painter and sculptor (1881-1973), co-founder of Cubism and one of the most influential artists of the 20th century.',
      style: 'Cubism',
      artworks: 45,
      nationality: 'Spanish'
    },
    {
      id: 4,
      name: 'Leonardo da Vinci',
      image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=600',
      bio: 'Italian Renaissance polymath (1452-1519), painter, sculptor, architect, and scientist known for the Mona Lisa.',
      style: 'Renaissance',
      artworks: 18,
      nationality: 'Italian'
    },
    {
      id: 5,
      name: 'Frida Kahlo',
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600',
      bio: 'Mexican painter (1907-1954) known for her self-portraits and works inspired by Mexican culture and nature.',
      style: 'Surrealism',
      artworks: 28,
      nationality: 'Mexican'
    },
    {
      id: 6,
      name: 'Salvador Dalí',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600',
      bio: 'Spanish Surrealist artist (1904-1989) known for his technical skill and striking bizarre images.',
      style: 'Surrealism',
      artworks: 36,
      nationality: 'Spanish'
    }
  ];

  return (
    <div className="artists-page">
      <div className="artists-header">
        <h1>Featured Artists</h1>
        <p>Discover the masters behind the masterpieces</p>
      </div>

      <div className="artists-list">
        {artists.map(artist => (
          <div key={artist.id} className="artist-row">
            <div 
              className={`artist-name-bar ${selectedArtist?.id === artist.id ? 'active' : ''}`}
              onClick={() => setSelectedArtist(selectedArtist?.id === artist.id ? null : artist)}
            >
              <span className="artist-name">{artist.name}</span>
              <span className="artist-style">{artist.style}</span>
              <span className="toggle-icon">{selectedArtist?.id === artist.id ? '−' : '+'}</span>
            </div>
            
            {selectedArtist?.id === artist.id && (
              <div className="artist-details">
                <img src={artist.image} alt={artist.name} className="artist-image" />
                <div className="artist-info">
                  <h3>{artist.name}</h3>
                  <p className="artist-bio">{artist.bio}</p>
                  <div className="artist-meta">
                    <div className="meta-item">
                      <strong>Style:</strong> {artist.style}
                    </div>
                    <div className="meta-item">
                      <strong>Nationality:</strong> {artist.nationality}
                    </div>
                    <div className="meta-item">
                      <strong>Artworks:</strong> {artist.artworks}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Artists;
