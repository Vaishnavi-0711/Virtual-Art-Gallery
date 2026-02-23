import React, { useState } from 'react';
import ArtworkCard from '../components/ArtworkCard';
import './Gallery.css';

const Gallery = () => {
  const [filter, setFilter] = useState('all');

  const artworks = [
    { id: 1, title: 'Starry Night', artist: 'Vincent van Gogh', price: 5000, category: 'impressionism', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800' },
    { id: 2, title: 'The Persistence of Memory', artist: 'Salvador Dalí', price: 4500, category: 'surrealism', image: 'https://images.unsplash.com/photo-1578926078164-61a39d3a4f4e?w=800' },
    { id: 3, title: 'Girl with a Pearl Earring', artist: 'Johannes Vermeer', price: 6000, category: 'baroque', image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=800' },
    { id: 4, title: 'The Great Wave', artist: 'Katsushika Hokusai', price: 3500, category: 'ukiyo-e', image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800' },
    { id: 5, title: 'The Scream', artist: 'Edvard Munch', price: 7000, category: 'expressionism', image: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=800' },
    { id: 6, title: 'Water Lilies', artist: 'Claude Monet', price: 5500, category: 'impressionism', image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800' },
    { id: 7, title: 'Abstract Composition', artist: 'Wassily Kandinsky', price: 4800, category: 'impressionism', image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800' },
    { id: 8, title: 'Modern Portrait', artist: 'Pablo Picasso', price: 6500, category: 'surrealism', image: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=800' },
  ];

  const filteredArtworks = filter === 'all' 
    ? artworks 
    : artworks.filter(art => art.category === filter);

  return (
    <div className="gallery-page">
      <div className="gallery-header">
        <h1>Art Gallery</h1>
        <p>Browse our extensive collection of masterpieces</p>
      </div>

      <div className="gallery-filters">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
        <button className={filter === 'impressionism' ? 'active' : ''} onClick={() => setFilter('impressionism')}>Impressionism</button>
        <button className={filter === 'surrealism' ? 'active' : ''} onClick={() => setFilter('surrealism')}>Surrealism</button>
        <button className={filter === 'baroque' ? 'active' : ''} onClick={() => setFilter('baroque')}>Baroque</button>
      </div>

      <div className="gallery-grid">
        {filteredArtworks.map(artwork => (
          <ArtworkCard key={artwork.id} {...artwork} />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
