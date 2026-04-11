import React, { memo } from 'react';
import './InsightsSelectedStatesBar.css';
import { useNiriksana } from '../../context/NiriksanaContext';

const InsightsSelectedStatesBar = memo(React.forwardRef((props, ref) => {
  const { selectedStates, comparisonMode, setComparisonMode } = useNiriksana();

  return (
    <div className="selected-states-bar glass-panel corner-brackets" ref={ref}>
      <div className="ssb-header">
        <div className="ssb-title-row">
          <div className="ssb-indicator" />
          <h3 className="ssb-title">TRACKED STATES</h3>
          <span className="ssb-count">{selectedStates.length}</span>
        </div>
        {selectedStates.length > 1 && (
          <div className="ssb-mode-toggle">
            <button
              className={`ssb-mode-btn ${comparisonMode === 'unified' ? 'active' : ''}`}
              onClick={() => setComparisonMode('unified')}
            >
              Unified
            </button>
            <button
              className={`ssb-mode-btn ${comparisonMode === 'comparison' ? 'active' : ''}`}
              onClick={() => setComparisonMode('comparison')}
            >
              Compare
            </button>
          </div>
        )}
      </div>

      <div className="ssb-states-display">
        {selectedStates.length > 0 ? (
          <div className="ssb-badges">
            {selectedStates.map((state, index) => (
              <span
                key={state}
                className="ssb-badge"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <span className="ssb-badge-dot" />
                {state}
              </span>
            ))}
          </div>
        ) : (
          <div className="ssb-empty">
            <svg className="ssb-empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="ssb-empty-text">Select states on the map to begin tracking</span>
          </div>
        )}
      </div>
    </div>
  );
}));

InsightsSelectedStatesBar.displayName = 'InsightsSelectedStatesBar';

export default InsightsSelectedStatesBar;
