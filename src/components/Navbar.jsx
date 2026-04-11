import React, { memo, useState, useCallback } from 'react';
import './Navbar.css'; 
import Logo from './logo/logo';
import { useNiriksana, QUICK_DATA_OPTIONS } from '../context/NiriksanaContext';

const Navbar = memo(({ onInsightsClick }) => {
  const { selectedStates, setActiveGraphType } = useNiriksana();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showDataDropdown, setShowDataDropdown] = useState(false);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setShowSearchResults(query.length > 0);
  };

  const handleSearchClear = () => {
    setSearchQuery('');
    setShowSearchResults(false);
  };

  const handleInsightsClick = useCallback(() => {
    if (onInsightsClick) {
      onInsightsClick();
    }
  }, [onInsightsClick]);

  const handleDataSelect = useCallback((dataId) => {
    setActiveGraphType(dataId);
    setShowDataDropdown(false);
    // Auto-scroll to insights
    if (onInsightsClick) {
      onInsightsClick();
    }
  }, [setActiveGraphType, onInsightsClick]);

  return (
    <header className="navbar glass-panel corner-brackets">
      <div className="logo">
        <span>Garuḍa</span>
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

      <div className="navbar-right">
        {/* Quick Data Selector */}
        <div className="data-selector-wrapper">
          <button
            className="data-selector-btn"
            onClick={() => setShowDataDropdown(!showDataDropdown)}
            title="Quick Data View"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            <span className="btn-text">DATA</span>
          </button>

          {showDataDropdown && (
            <>
              <div className="dropdown-backdrop" onClick={() => setShowDataDropdown(false)} />
              <div className="data-dropdown">
                <div className="data-dropdown-header">QUICK DATA VIEW</div>
                {QUICK_DATA_OPTIONS.map(option => (
                  <button
                    key={option.id}
                    className="data-option"
                    onClick={() => handleDataSelect(option.id)}
                  >
                    <span className="data-option-icon">{option.icon}</span>
                    <span className="data-option-label">{option.label}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Insights Button */}
        <button className="insights-btn" onClick={handleInsightsClick} title="View Insights">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
          <span className="btn-text">INSIGHTS</span>
          {selectedStates.length > 0 && (
            <span className="state-count-badge">{selectedStates.length}</span>
          )}
        </button>

        <div className="status">
          <span className="pulse-dot"></span> 
          <span className="status-text">ACTIVE</span>
        </div>
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;