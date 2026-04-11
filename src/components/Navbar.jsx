import React from 'react';
import './Navbar.css'; 
import Logo from './logo/logo';

const Navbar = () => {
  return (
    <header className="navbar glass-panel corner-brackets">
      <div className="logo">
        <span>Grudah</span>
          <Logo></Logo>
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