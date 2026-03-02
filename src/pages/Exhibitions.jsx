import React, { useState } from 'react';
import BackButton from '../components/BackButton';
import './Exhibitions.css';

const Exhibitions = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('All');

  const exhibitions = [
    {
      id: 1,
      title: 'Impressionism Masters',
      description: 'A curated collection of impressionist masterpieces from Monet, Renoir, and Degas',
      artworks: 12,
      curator: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800',
      category: 'Painting',
      style: 'Impressionism'
    },
    {
      id: 2,
      title: 'Modern Perspectives',
      description: 'Contemporary art from emerging artists exploring new mediums and techniques',
      artworks: 18,
      curator: 'Michael Chen',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800',
      category: 'Digital Art',
      style: 'Contemporary'
    },
    {
      id: 3,
      title: 'Renaissance Revival',
      description: 'Journey through classical art and rediscover the masters of the Renaissance period',
      artworks: 15,
      curator: 'Elena Martinez',
      image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800',
      category: 'Painting',
      style: 'Renaissance'
    },
    {
      id: 4,
      title: 'Abstract Expressions',
      description: 'Bold colors and dynamic forms in this celebration of abstract expressionism',
      artworks: 20,
      curator: 'David Williams',
      image: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=800',
      category: 'Painting',
      style: 'Abstract'
    },
    {
      id: 5,
      title: 'Sculptural Forms',
      description: 'Three-dimensional masterpieces exploring form, space, and material',
      artworks: 10,
      curator: 'Robert Anderson',
      image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800',
      category: 'Sculpture',
      style: 'Contemporary'
    },
    {
      id: 6,
      title: 'Urban Photography',
      description: 'Capturing the essence of city life through the lens',
      artworks: 25,
      curator: 'Lisa Park',
      image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800',
      category: 'Photography',
      style: 'Realism'
    },
    {
      id: 7,
      title: 'Contemporary Paintings',
      description: 'Modern painting techniques and innovative approaches to traditional canvas',
      artworks: 14,
      curator: 'Alex Turner',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800',
      category: 'Painting',
      style: 'Contemporary'
    },
    {
      id: 8,
      title: 'Realistic Paintings',
      description: 'Hyperrealistic paintings that blur the line between art and photography',
      artworks: 16,
      curator: 'Maria Santos',
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800',
      category: 'Painting',
      style: 'Realism'
    },
    {
      id: 9,
      title: 'Abstract Sculptures',
      description: 'Modern sculptural forms exploring abstract concepts and materials',
      artworks: 8,
      curator: 'James Wilson',
      image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800',
      category: 'Sculpture',
      style: 'Abstract'
    },
    {
      id: 10,
      title: 'Renaissance Sculptures',
      description: 'Classical sculptural masterpieces from the Renaissance era',
      artworks: 12,
      curator: 'Isabella Romano',
      image: 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800',
      category: 'Sculpture',
      style: 'Renaissance'
    },
    {
      id: 11,
      title: 'Impressionist Photography',
      description: 'Photographic works inspired by impressionist painting techniques',
      artworks: 20,
      curator: 'Sophie Laurent',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800',
      category: 'Photography',
      style: 'Impressionism'
    },
    {
      id: 12,
      title: 'Contemporary Photography',
      description: 'Cutting-edge photographic art from today\'s leading photographers',
      artworks: 22,
      curator: 'David Kim',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      category: 'Photography',
      style: 'Contemporary'
    },
    {
      id: 13,
      title: 'Abstract Photography',
      description: 'Experimental photography exploring abstract forms and concepts',
      artworks: 18,
      curator: 'Nina Petrov',
      image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800',
      category: 'Photography',
      style: 'Abstract'
    },
    {
      id: 14,
      title: 'Digital Renaissance',
      description: 'Digital art reimagining classical Renaissance themes',
      artworks: 15,
      curator: 'Marcus Chen',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800',
      category: 'Digital Art',
      style: 'Renaissance'
    },
    {
      id: 15,
      title: 'Digital Impressionism',
      description: 'Digital artworks inspired by impressionist masters',
      artworks: 17,
      curator: 'Emma Watson',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      category: 'Digital Art',
      style: 'Impressionism'
    },
    {
      id: 16,
      title: 'Abstract Digital Art',
      description: 'Cutting-edge abstract compositions created with digital tools',
      artworks: 19,
      curator: 'Ryan Foster',
      image: 'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=800',
      category: 'Digital Art',
      style: 'Abstract'
    },
    {
      id: 17,
      title: 'Realistic Digital Art',
      description: 'Hyperrealistic digital paintings and illustrations',
      artworks: 21,
      curator: 'Olivia Martinez',
      image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800',
      category: 'Digital Art',
      style: 'Realism'
    },
    {
      id: 18,
      title: 'Impressionist Sculptures',
      description: 'Sculptural works capturing the essence of impressionism in 3D form',
      artworks: 9,
      curator: 'Pierre Dubois',
      image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=800',
      category: 'Sculpture',
      style: 'Impressionism'
    },
    {
      id: 19,
      title: 'Realistic Sculptures',
      description: 'Lifelike sculptural representations of human form and nature',
      artworks: 11,
      curator: 'Anna Kowalski',
      image: 'https://images.unsplash.com/photo-1566305977571-5666677c6e98?w=800',
      category: 'Sculpture',
      style: 'Realism'
    },
    {
      id: 20,
      title: 'Renaissance Photography',
      description: 'Photographic compositions inspired by Renaissance art principles',
      artworks: 13,
      curator: 'Leonardo Rossi',
      image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=800',
      category: 'Photography',
      style: 'Renaissance'
    }
  ];

  const categoryImages = {
    'All': 'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=100',
    'Painting': 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=100',
    'Sculpture': 'https://images.unsplash.com/photo-1578926078060-6e9b61e55a79?w=100',
    'Photography': 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=100',
    'Digital Art': 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=100'
  };

  const styleImages = {
    'All': 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=100',
    'Impressionism': 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=100',
    'Renaissance': 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=100',
    'Abstract': 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=100',
    'Contemporary': 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=100',
    'Realism': 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=100'
  };

  const categories = ['All', 'Painting', 'Sculpture', 'Photography', 'Digital Art'];
  const styles = ['All', 'Impressionism', 'Renaissance', 'Abstract', 'Contemporary', 'Realism'];

  const filteredExhibitions = exhibitions.filter(exhibition => {
    const categoryMatch = selectedCategory === 'All' || exhibition.category === selectedCategory;
    const styleMatch = selectedStyle === 'All' || exhibition.style === selectedStyle;
    return categoryMatch && styleMatch;
  });

  return (
    <div className="exhibitions-page">
      <BackButton onNavigate={onNavigate} targetPage="home" label="Back to Home" />
      <div className="exhibitions-header">
        <h1>Curated Exhibitions</h1>
        <p>Explore our carefully curated collections and thematic exhibitions</p>
      </div>

      <div className="filters-container">
        <div className="filter-group">
          <label>Category:</label>
          <div className="filter-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                <img src={categoryImages[category]} alt={category} className="filter-icon" />
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Style:</label>
          <div className="filter-buttons">
            {styles.map(style => (
              <button
                key={style}
                className={`filter-btn ${selectedStyle === style ? 'active' : ''}`}
                onClick={() => setSelectedStyle(style)}
              >
                <img src={styleImages[style]} alt={style} className="filter-icon" />
                {style}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="exhibitions-grid">
        {filteredExhibitions.map(exhibition => (
          <div key={exhibition.id} className="exhibition-card">
            <div className="exhibition-image-wrapper">
              <img src={exhibition.image} alt={exhibition.title} className="exhibition-image" />
              <div className="exhibition-overlay">
                <button className="cart-btn" onClick={() => onNavigate('artwork', exhibition)}>Add to Cart</button>
                <button className="buy-btn" onClick={() => onNavigate('artwork', exhibition)}>Buy Now</button>
              </div>
            </div>
            <div className="exhibition-content">
              <div className="exhibition-tags">
                <span className="tag">{exhibition.category}</span>
                <span className="tag">{exhibition.style}</span>
              </div>
              <h3>{exhibition.title}</h3>
              <p>{exhibition.description}</p>
              <div className="exhibition-details">
                <span>{exhibition.artworks} Artworks</span>
                <span>•</span>
                <span>Curated by {exhibition.curator}</span>
              </div>
              <button className="view-btn" onClick={() => onNavigate('artwork', exhibition)}>View Exhibition</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Exhibitions;
