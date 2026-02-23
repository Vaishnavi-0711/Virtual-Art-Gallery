import React from 'react';
import './Sidebar.css';

const Sidebar = ({ role }) => {
  const menuItems = {
    admin: ['Dashboard', 'Users', 'Artworks', 'Artists', 'Settings'],
    artist: ['Dashboard', 'My Artworks', 'Upload', 'Sales', 'Profile'],
    curator: ['Dashboard', 'Exhibitions', 'Artworks', 'Insights', 'Schedule']
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>{role.charAt(0).toUpperCase() + role.slice(1)} Panel</h3>
      </div>
      <nav className="sidebar-nav">
        {menuItems[role]?.map((item, index) => (
          <a key={index} href="#" className="sidebar-link">{item}</a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
