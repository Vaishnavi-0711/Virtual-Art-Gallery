import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const [activeRole, setActiveRole] = useState('admin');

  const roles = ['admin', 'artist', 'curator', 'visitor'];

  return (
    <div className="unified-dashboard">
      <div className="role-selector">
        {roles.map(role => (
          <button
            key={role}
            className={`role-btn ${activeRole === role ? 'active' : ''}`}
            onClick={() => setActiveRole(role)}
          >
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </button>
        ))}
      </div>

      <div className="dashboard-content">
        {activeRole === 'admin' && <AdminPanel />}
        {activeRole === 'artist' && <ArtistPanel />}
        {activeRole === 'curator' && <CuratorPanel />}
        {activeRole === 'visitor' && <VisitorPanel />}
      </div>
    </div>
  );
};

const AdminPanel = () => (
  <div className="panel">
    <h1>Admin Dashboard</h1>
    <div className="metrics">
      <div className="metric-card"><h3>Total Users</h3><p>1,245</p></div>
      <div className="metric-card"><h3>Total Artworks</h3><p>3,892</p></div>
      <div className="metric-card"><h3>Active Artists</h3><p>156</p></div>
      <div className="metric-card"><h3>Revenue</h3><p>$45,230</p></div>
    </div>
    <div className="section">
      <h2>Recent Users</h2>
      <div className="table">
        <div className="row header"><span>Name</span><span>Role</span><span>Status</span></div>
        <div className="row"><span>John Doe</span><span>Artist</span><span className="active">Active</span></div>
        <div className="row"><span>Jane Smith</span><span>Curator</span><span className="active">Active</span></div>
      </div>
    </div>
  </div>
);

const ArtistPanel = () => {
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
    }
  ];

  return (
    <div className="panel">
      <h1>Artist Dashboard</h1>
      <div className="metrics">
        <div className="metric-card"><h3>Total Artworks</h3><p>24</p></div>
        <div className="metric-card"><h3>Total Sales</h3><p>$12,450</p></div>
        <div className="metric-card"><h3>Views</h3><p>3,892</p></div>
        <div className="metric-card"><h3>Favorites</h3><p>156</p></div>
      </div>
      
      <div className="section">
        <h2>Featured Artists</h2>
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
                  <div className="artist-info-detail">
                    <h3>{artist.name}</h3>
                    <p className="artist-bio">{artist.bio}</p>
                    <div className="artist-meta">
                      <div className="meta-item"><strong>Style:</strong> {artist.style}</div>
                      <div className="meta-item"><strong>Nationality:</strong> {artist.nationality}</div>
                      <div className="meta-item"><strong>Artworks:</strong> {artist.artworks}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CuratorPanel = () => (
  <div className="panel">
    <h1>Curator Dashboard</h1>
    <div className="metrics">
      <div className="metric-card"><h3>Exhibitions</h3><p>8</p></div>
      <div className="metric-card"><h3>Curated Works</h3><p>156</p></div>
      <div className="metric-card"><h3>Total Views</h3><p>12,340</p></div>
      <div className="metric-card"><h3>Insights</h3><p>24</p></div>
    </div>
    <div className="section">
      <h2>Active Exhibitions</h2>
      <div className="exhibition-grid">
        <div className="exhibition-card">
          <img src="https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400" alt="Impressionism" />
          <div className="exhibition-info">
            <h3>Impressionism Masters</h3>
            <p>12 Artworks • 2,340 Views</p>
          </div>
        </div>
        <div className="exhibition-card">
          <img src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400" alt="Modern Art" />
          <div className="exhibition-info">
            <h3>Modern Perspectives</h3>
            <p>18 Artworks • 1,890 Views</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const VisitorPanel = () => (
  <div className="panel">
    <h1>Visitor Dashboard</h1>
    <div className="metrics">
      <div className="metric-card"><h3>Favorites</h3><p>32</p></div>
      <div className="metric-card"><h3>Visited</h3><p>145</p></div>
      <div className="metric-card"><h3>Tours</h3><p>8</p></div>
      <div className="metric-card"><h3>Comments</h3><p>12</p></div>
    </div>
    <div className="section">
      <h2>My Favorites</h2>
      <div className="artwork-grid">
        <div className="artwork-item">
          <img src="https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400" alt="Starry Night" />
          <div className="artwork-info">
            <h3>Starry Night</h3>
            <p>Van Gogh • Added 2 days ago</p>
          </div>
        </div>
        <div className="artwork-item">
          <img src="https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=400" alt="Mona Lisa" />
          <div className="artwork-info">
            <h3>Mona Lisa</h3>
            <p>Da Vinci • Added 5 days ago</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Dashboard;
