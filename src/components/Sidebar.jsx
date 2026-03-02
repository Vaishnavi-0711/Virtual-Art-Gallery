import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ role }) => {
  const menuItems = {
    admin: [
      { name: 'Dashboard', path: '/admin' },
      { name: 'Users', path: '/admin/users' },
      { name: 'Artworks', path: '/admin/artworks' },
      { name: 'Artists', path: '/admin/artists' },
      { name: 'Settings', path: '/admin/settings' }
    ],
    artist: [
      { name: 'Dashboard', path: '/artist' },
      { name: 'My Artworks', path: '/artist/artworks' },
      { name: 'Upload', path: '/artist/upload' },
      { name: 'Sales', path: '/artist/sales' },
      { name: 'Profile', path: '/artist/profile' }
    ],
    curator: [
      { name: 'Dashboard', path: '/curator' },
      { name: 'Exhibitions', path: '/curator/exhibitions' },
      { name: 'Artworks', path: '/curator/artworks' },
      { name: 'Insights', path: '/curator/insights' },
      { name: 'Schedule', path: '/curator/schedule' }
    ]
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>{role.charAt(0).toUpperCase() + role.slice(1)} Panel</h3>
      </div>

      <nav className="sidebar-nav">
        {menuItems[role]?.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="sidebar-link"
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;