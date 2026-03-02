import React, { useState } from 'react';
import BackButton from '../components/BackButton';
import ArtworkCard from '../components/ArtworkCard';
import './Gallery.css';

const Gallery = ({ onNavigate }) => {
  const [filter, setFilter] = useState('all');

  const artworks = [
    { id: 1, title: 'Starry Night', artist: 'Vincent van Gogh', price: 5000, category: 'impressionism', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800' },
    { id: 2, title: 'The Persistence of Memory', artist: 'Salvador Dalí', price: 4500, category: 'surrealism', image: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800' },
    { id: 3, title: 'Girl with a Pearl Earring', artist: 'Johannes Vermeer', price: 6000, category: 'baroque', image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800' },
    { id: 4, title: 'The Great Wave', artist: 'Katsushika Hokusai', price: 3500, category: 'ukiyo-e', image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800' },
    { id: 5, title: 'The Scream', artist: 'Edvard Munch', price: 7000, category: 'expressionism', image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800' },
    { id: 6, title: 'Water Lilies', artist: 'Claude Monet', price: 5500, category: 'impressionism', image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800' },
    { id: 7, title: 'Abstract Composition', artist: 'Wassily Kandinsky', price: 4800, category: 'abstract', image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800' },
    { id: 8, title: 'Modern Portrait', artist: 'Pablo Picasso', price: 6500, category: 'surrealism', image: 'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=800' },
    { id: 9, title: 'The Kiss', artist: 'Gustav Klimt', price: 8000, category: 'impressionism', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800' },
    { id: 10, title: 'Mona Lisa', artist: 'Leonardo da Vinci', price: 9500, category: 'baroque', image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800' },
    { id: 11, title: 'The Birth of Venus', artist: 'Sandro Botticelli', price: 7500, category: 'baroque', image: 'https://images.unsplash.com/photo-1579541814924-49fef17c5be5?w=800' },
    { id: 12, title: 'Guernica', artist: 'Pablo Picasso', price: 8500, category: 'expressionism', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' },
    { id: 13, title: 'The Night Watch', artist: 'Rembrandt', price: 6800, category: 'baroque', image: 'https://images.unsplash.com/photo-1579762715118-a6f1d4b934f1?w=800' },
    { id: 14, title: 'Impression Sunrise', artist: 'Claude Monet', price: 5200, category: 'impressionism', image: 'https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?w=800' },
    { id: 15, title: 'The Garden of Earthly Delights', artist: 'Hieronymus Bosch', price: 9000, category: 'surrealism', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800' },
    { id: 16, title: 'American Gothic', artist: 'Grant Wood', price: 4200, category: 'expressionism', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800' },
    { id: 17, title: 'The Last Supper', artist: 'Leonardo da Vinci', price: 10000, category: 'baroque', image: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=800' },
    { id: 18, title: 'Sunflowers', artist: 'Vincent van Gogh', price: 5800, category: 'impressionism', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800' },
    { id: 19, title: 'The Creation of Adam', artist: 'Michelangelo', price: 9200, category: 'baroque', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800' },
    { id: 20, title: 'Les Demoiselles d\'Avignon', artist: 'Pablo Picasso', price: 7800, category: 'abstract', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800' },
    { id: 21, title: 'The Thinker', artist: 'Auguste Rodin', price: 6200, category: 'expressionism', image: 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800' },
    { id: 22, title: 'Composition VIII', artist: 'Wassily Kandinsky', price: 5400, category: 'abstract', image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800' },
    { id: 23, title: 'The Swing', artist: 'Jean-Honoré Fragonard', price: 6600, category: 'baroque', image: 'https://images.unsplash.com/photo-1566305977571-5666677c6e98?w=800' },
    { id: 24, title: 'Nighthawks', artist: 'Edward Hopper', price: 7200, category: 'expressionism', image: 'https://images.unsplash.com/photo-1579762715118-a6f1d4b934f1?w=800' }
  ];

  const filteredArtworks = filter === 'all' 
    ? artworks 
    : artworks.filter(art => art.category === filter);

  return (
    <div className="gallery-page">
      <BackButton onNavigate={onNavigate} targetPage="home" label="Back to Home" />
      <div className="gallery-header">
        <h1>Art Gallery</h1>
        <p>Browse our extensive collection of masterpieces</p>
      </div>

      <div className="gallery-filters">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
        <button className={filter === 'impressionism' ? 'active' : ''} onClick={() => setFilter('impressionism')}>Impressionism</button>
        <button className={filter === 'surrealism' ? 'active' : ''} onClick={() => setFilter('surrealism')}>Surrealism</button>
        <button className={filter === 'baroque' ? 'active' : ''} onClick={() => setFilter('baroque')}>Baroque</button>
        <button className={filter === 'expressionism' ? 'active' : ''} onClick={() => setFilter('expressionism')}>Expressionism</button>
        <button className={filter === 'abstract' ? 'active' : ''} onClick={() => setFilter('abstract')}>Abstract</button>
      </div>

      <div className="gallery-grid">
        {filteredArtworks.map(artwork => (
          <ArtworkCard key={artwork.id} {...artwork} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
