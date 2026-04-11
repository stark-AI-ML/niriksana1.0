import React, { memo, useState } from 'react';
import './InsightsPanel.css';

const InsightsRightPanel = memo(({ selectedStates, onStateChange }) => {
  const [showCompareDropdown, setShowCompareDropdown] = useState(false);
  const [showFeaturesDropdown, setShowFeaturesDropdown] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [showAiResults, setShowAiResults] = useState(false);

  const compareOptions = [
    { id: 'agriculture', label: 'Agricultural Output', icon: '🌾' },
    { id: 'economy', label: 'Economic Indicators', icon: '📈' },
    { id: 'population', label: 'Population & Demographics', icon: '👥' },
    { id: 'infrastructure', label: 'Infrastructure', icon: '🏗️' },
    { id: 'climate', label: 'Climate & Weather', icon: '🌤️' }
  ];

  const featureOptions = [
    { id: 'forecast', label: 'Predictive Analysis', icon: '🔮' },
    { id: 'benchmarks', label: 'Benchmarking', icon: '📊' },
    { id: 'alerts', label: 'Alert Settings', icon: '🔔' },
    { id: 'export', label: 'Data Export', icon: '💾' },
    { id: 'custom', label: 'Custom Reports', icon: '📋' }
  ];

  const handleAiSearch = (e) => {
    e.preventDefault();
    if (aiQuery.trim()) {
      setShowAiResults(true);
      console.log('AI Search Query:', aiQuery);
      // TODO: Integrate with AI backend
    }
  };

  const handleClearAi = () => {
    setAiQuery('');
    setShowAiResults(false);
  };

  const handleFeatureClick = (id) => {
    console.log('Feature clicked:', id);
    setShowFeaturesDropdown(false);
    // TODO: Handle feature click logic
  };

  return (
    <aside className="insights-panel right glass-panel corner-brackets">
      <h2 className="panel-title">[COMPARE & ANALYZE]</h2>

      <div className="panel-section">
        <h3 className="subsection-title">COMPARE BY</h3>
        <div className="compare-dropdown-wrapper">
          <button
            className="dropdown-button"
            onClick={() => setShowCompareDropdown(!showCompareDropdown)}
          >
            <span className="button-label">
              {selectedStates.length < 2
                ? 'Select 2 States to Compare'
                : `Compare ${selectedStates.length} States`}
            </span>
            <svg className="dropdown-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M7 10l5 5 5-5z"/>
            </svg>
          </button>

          {showCompareDropdown && (
            <div className="compare-dropdown">
              {compareOptions.map(option => (
                <button
                  key={option.id}
                  className="compare-option"
                  onClick={() => {
                    console.log('Compare:', option.id);
                    setShowCompareDropdown(false);
                  }}
                >
                  <span className="option-icon">{option.icon}</span>
                  <span className="option-label">{option.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="comparison-status">
          {selectedStates.length === 0 ? (
            <p className="status-text">Select states to enable comparison</p>
          ) : selectedStates.length === 1 ? (
            <p className="status-text">Select one more state for comparison</p>
          ) : (
            <p className="status-text highlight">Ready for comparison</p>
          )}
        </div>
      </div>

      <div className="divider"></div>

      <div className="panel-section">
        <h3 className="subsection-title">AI SEARCH</h3>
        <form onSubmit={handleAiSearch} className="ai-search-form">
          <div className="ai-input-wrapper">
            <input
              type="text"
              className="ai-input"
              placeholder="Ask about data..."
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              maxLength={150}
            />
            {aiQuery && (
              <button
                type="button"
                className="clear-ai-btn"
                onClick={handleClearAi}
              >
                ✕
              </button>
            )}
          </div>
          <button
            type="submit"
            className="ai-search-btn"
            disabled={!aiQuery.trim()}
          >
            <svg viewBox="0 0 24 24" className="icon">
              <path fill="currentColor" d="M10.5 1.5H3.75A2.25 2.25 0 001.5 3.75v16.5A2.25 2.25 0 003.75 22.5h16.5a2.25 2.25 0 002.25-2.25V13.5"/>
            </svg>
          </button>
        </form>
        <div className="ai-char-count">{aiQuery.length}/150</div>

        {showAiResults && aiQuery && (
          <div className="ai-results">
            <div className="result-item">
              <span className="result-label">Query:</span>
              <span className="result-value">{aiQuery}</span>
            </div>
            <div className="result-item">
              <span className="result-label">Status:</span>
              <span className="result-value">Processing...</span>
            </div>
          </div>
        )}
      </div>

      <div className="divider"></div>

      <div className="panel-section">
        <h3 className="subsection-title">MORE FEATURES</h3>
        <div className="features-dropdown-wrapper">
          <button
            className="features-button"
            onClick={() => setShowFeaturesDropdown(!showFeaturesDropdown)}
          >
            <span>Additional Tools</span>
            <svg className="dropdown-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M7 10l5 5 5-5z"/>
            </svg>
          </button>

          {showFeaturesDropdown && (
            <div className="features-dropdown">
              {featureOptions.map(option => (
                <button
                  key={option.id}
                  className="feature-option"
                  onClick={() => handleFeatureClick(option.id)}
                >
                  <span className="feature-icon">{option.icon}</span>
                  <span className="feature-label">{option.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="panel-footer">
        <div className="info-badge">
          <span className="badge-label">Version:</span>
          <span className="badge-value">v1.0</span>
        </div>
      </div>
    </aside>
  );
});

InsightsRightPanel.displayName = 'InsightsRightPanel';

export default InsightsRightPanel;
