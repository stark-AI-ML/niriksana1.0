import React, { memo, useState } from 'react';
import './InsightsTopBar.css';

// Mock state data - replace with real API data
const STATES_DATA = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
];

const MANDI_PRICES = {
  'default': [
    { crop: 'Wheat', price: '₹2,400/qt', change: '+2.5%' },
    { crop: 'Rice', price: '₹3,100/qt', change: '-1.2%' },
    { crop: 'Corn', price: '₹1,850/qt', change: '+0.8%' }
  ]
};

const InsightsTopBar = memo(({ selectedStates, onStateChange }) => {
  const [showStateDropdown, setShowStateDropdown] = useState(false);
  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [searchStateQuery, setSearchStateQuery] = useState('');

  const filteredStates = STATES_DATA.filter(state =>
    state.toLowerCase().includes(searchStateQuery.toLowerCase()) &&
    !selectedStates.includes(state)
  );

  const toggleState = (state) => {
    const newStates = selectedStates.includes(state)
      ? selectedStates.filter(s => s !== state)
      : [...selectedStates, state];
    onStateChange(newStates);
  };

  const handleExport = (format) => {
    console.log(`Exporting as ${format}`);
    setShowExportDropdown(false);
    // TODO: Implement export functionality
  };

  const mandiData = MANDI_PRICES['default'];

  return (
    <div className="insights-top-bar glass-panel corner-brackets">
      <div className="top-bar-section state-selector">
        <h3 className="section-title">SELECT STATE(S)</h3>
        <div className="state-selector-wrapper">
          <button 
            className="state-dropdown-btn"
            onClick={() => setShowStateDropdown(!showStateDropdown)}
          >
            <span className="states-badge">
              {selectedStates.length === 0 
                ? 'Choose States' 
                : `${selectedStates.length} Selected`}
            </span>
            <svg viewBox="0 0 24 24" className="dropdown-icon">
              <path fill="currentColor" d="M7 10l5 5 5-5z"/>
            </svg>
          </button>
          
          {selectedStates.length > 0 && (
            <div className="selected-states">
              {selectedStates.map(state => (
                <span key={state} className="state-badge">
                  {state.split(' ')[0]}
                  <button 
                    className="remove-state"
                    onClick={() => toggleState(state)}
                  >✕</button>
                </span>
              ))}
            </div>
          )}

          {showStateDropdown && (
            <div className="state-dropdown">
              <input
                type="text"
                className="state-search"
                placeholder="Search states..."
                value={searchStateQuery}
                onChange={(e) => setSearchStateQuery(e.target.value)}
                autoFocus
              />
              <div className="state-list">
                {filteredStates.map(state => (
                  <label key={state} className="state-option">
                    <input
                      type="checkbox"
                      checked={selectedStates.includes(state)}
                      onChange={() => toggleState(state)}
                      disabled={selectedStates.length >= 2 && !selectedStates.includes(state)}
                    />
                    <span>{state}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="top-bar-section mandi-prices">
        <h3 className="section-title">MANDI PRICES</h3>
        <div className="mandi-grid">
          {mandiData.map(item => (
            <div key={item.crop} className="mandi-item">
              <div className="mandi-crop">{item.crop}</div>
              <div className="mandi-price">{item.price}</div>
              <div className={`mandi-change ${item.change.includes('+') ? 'up' : 'down'}`}>
                {item.change}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="top-bar-section petrol-info">
        <h3 className="section-title">PETROL</h3>
        <div className="petrol-card">
          <div className="petrol-price">₹98.5/L</div>
          <div className="petrol-change up">+0.15%</div>
        </div>
      </div>

      <div className="top-bar-section actions">
        <div className="export-dropdown-wrapper">
          <button
            className="export-btn"
            onClick={() => setShowExportDropdown(!showExportDropdown)}
          >
            <svg viewBox="0 0 24 24" className="icon">
              <path fill="currentColor" d="M19 12v7H5v-7m0-2V5h14v5m-6-3v5M7 2h10v2H7V2Z"/>
            </svg>
            Export
          </button>
          {showExportDropdown && (
            <div className="export-dropdown">
              <button onClick={() => handleExport('image')}>📊 Export as Image</button>
              <button onClick={() => handleExport('pdf')}>📄 Export as PDF</button>
              <button onClick={() => handleExport('csv')}>📋 Export as CSV</button>
            </div>
          )}
        </div>
        <button className="full-view-btn">
          ⛶ Full View
        </button>
      </div>
    </div>
  );
});

InsightsTopBar.displayName = 'InsightsTopBar';

export default InsightsTopBar;
