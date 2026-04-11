import React, { memo, useState } from 'react';
import './Navbar.css'; 
import Logo from './logo/logo';

const Navbar = memo(() => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setShowSearchResults(query.length > 0);
  };

  const handleSearchClear = () => {
    setSearchQuery('');
    setShowSearchResults(false);
  };

  const handleInsightsClick = () => {
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.scrollBy({ top: 200, behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar glass-panel corner-brackets">
      <div className="logo">
        <span>Grudah</span>
        <Logo />
      </div>
      
      <div className="search-container">
        <div className="search-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search states, data..."
            value={searchQuery}
            onChange={handleSearch}
            onFocus={() => searchQuery && setShowSearchResults(true)}
          />
          {searchQuery && (
            <button className="clear-btn" onClick={handleSearchClear}>✕</button>
          )}
        </div>
        {showSearchResults && searchQuery && (
          <div className="search-results-dropdown">
            <div className="search-result-item">Searching for "{searchQuery}"...</div>
          </div>
        )}
      </div>

      <button className="insights-btn" onClick={handleInsightsClick} title="View Insights">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
        </svg>
      </button>

      <div className="status">
        <span className="pulse-dot"></span> 
        <span className="status-text">ACTIVE</span>
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;