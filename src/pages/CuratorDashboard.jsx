import React from 'react';
import Sidebar from '../components/Sidebar';
import './CuratorDashboard.css';

const CuratorDashboard = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar role="curator" />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <h1>Curator Dashboard</h1>
          <button className="create-btn">+ Create Exhibition</button>
        </div>

        <div className="exhibitions-section">
          <h2>Active Exhibitions</h2>
          <div className="exhibitions-grid">
            <div className="exhibition-card">
              <div className="exhibition-image">Impressionism Collection</div>
              <div className="exhibition-info">
                <h3>Impressionism Masters</h3>
                <p>A curated collection of impressionist masterpieces</p>
                <div className="exhibition-meta">
                  <span>12 Artworks</span>
                  <span>•</span>
                  <span>2,340 Views</span>
                </div>
              </div>
            </div>
            <div className="exhibition-card">
              <div className="exhibition-image">Modern Art Collection</div>
              <div className="exhibition-info">
                <h3>Modern Perspectives</h3>
                <p>Contemporary art from emerging artists</p>
                <div className="exhibition-meta">
                  <span>18 Artworks</span>
                  <span>•</span>
                  <span>1,890 Views</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="insights-section">
          <h2>Cultural Insights</h2>
          <div className="insights-list">
            <div className="insight-item">
              <h4>Renaissance Art Movement</h4>
              <p>Added cultural context for 8 artworks</p>
            </div>
            <div className="insight-item">
              <h4>Japanese Ukiyo-e</h4>
              <p>Historical background and artist biographies</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CuratorDashboard;
