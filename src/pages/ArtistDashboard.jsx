import React from 'react';
import Sidebar from '../components/Sidebar';
import './ArtistDashboard.css';

const ArtistDashboard = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar role="artist" />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <h1>Artist Dashboard</h1>
          <button className="upload-btn">+ Upload Artwork</button>
        </div>

        <div className="metrics-grid">
          <div className="metric-card">
            <h3>Total Artworks</h3>
            <p className="metric-value">24</p>
          </div>
          <div className="metric-card">
            <h3>Total Sales</h3>
            <p className="metric-value">$12,450</p>
          </div>
          <div className="metric-card">
            <h3>Views</h3>
            <p className="metric-value">3,892</p>
          </div>
          <div className="metric-card">
            <h3>Favorites</h3>
            <p className="metric-value">156</p>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>My Artworks</h2>
          <div className="artworks-table">
            <div className="table-row table-header">
              <span>Artwork</span>
              <span>Price</span>
              <span>Views</span>
              <span>Status</span>
            </div>
            <div className="table-row">
              <span>Starry Night</span>
              <span>$5,000</span>
              <span>892</span>
              <span className="status-active">Active</span>
            </div>
            <div className="table-row">
              <span>Water Lilies</span>
              <span>$5,500</span>
              <span>654</span>
              <span className="status-active">Active</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ArtistDashboard;
