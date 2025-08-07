import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <NavLink to="/home" className="nav-item">
        <span className="nav-icon">🏠</span>
        <span className="nav-label">Home</span>
      </NavLink>
      <NavLink to="/bookmarks" className="nav-item">
        <span className="nav-icon">🔖</span>
        <span className="nav-label">Bookmarks</span>
      </NavLink>
      <NavLink to="/profile" className="nav-item">
        <span className="nav-icon">👤</span>
        <span className="nav-label">Profile</span>
      </NavLink>
    </nav>
  );
};

export default Navbar;
