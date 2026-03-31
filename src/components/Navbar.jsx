import React from 'react';
import './Navbar.css'; // or include styles in App.css

const Navbar = () => {
  return (
    <header className="navbar glass-panel corner-brackets">
      <div className="logo">
        <span className="glow-text">[OSINT_GRID]</span>
      </div>
      <nav className="nav-links">
        <a href="#">DASHBOARD</a>
        <a href="#">MAP</a>
        <a href="#">LOGS</a>
        <a href="#">ANALYTICS</a>
      </nav>
      <div className="status">
        <span className="pulse-dot"></span> SYSTEM ONLINE
      </div>
    </header>
  );
};

export default Navbar;