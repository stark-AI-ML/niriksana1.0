import React, { memo, useMemo } from 'react';
import './InsightsMainContent.css';

const InsightsMainContent = memo(({ selectedStates, activeGraphType }) => {
  // Mock data for different graph types
  const mockGraphData = useMemo(() => ({
    'population': {
      title: 'Population Statistics',
      icon: '👥',
      description: 'Population trends and demographics'
    },
    'crop-yield': {
      title: 'Crop Yield Trends',
      icon: '🌾',
      description: 'Agricultural productivity over time'
    },
    'gdp': {
      title: 'GDP Growth',
      icon: '📈',
      description: 'Economic growth indicators'
    },
    'mandi': {
      title: 'Mandi Prices',
      icon: '🏪',
      description: 'Agricultural market prices'
    },
    'default': {
      title: 'Economic Overview',
      icon: '📊',
      description: 'General economic indicators for India'
    }
  }), []);

  const currentGraph = mockGraphData[activeGraphType] || mockGraphData['default'];

  const renderGraphPlaceholder = () => (
    <div className="graph-placeholder">
      <div className="graph-header">
        <span className="graph-icon">{currentGraph.icon}</span>
        <div className="graph-info">
          <h3 className="graph-title">{currentGraph.title}</h3>
          <p className="graph-description">{currentGraph.description}</p>
        </div>
      </div>
      <div className="graph-canvas">
        {/* SVG Graph Placeholder */}
        <svg className="sample-chart" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">
          {/* Grid lines */}
          {[...Array(5)].map((_, i) => (
            <g key={`grid-h-${i}`}>
              <line x1="0" y1={i * 50} x2="400" y2={i * 50} stroke="rgba(0, 243, 255, 0.1)" strokeWidth="1"/>
              <text x="-5" y={i * 50 + 5} fontSize="10" fill="rgba(0, 243, 255, 0.5)" textAnchor="end">
                {(5 - i) * 20}%
              </text>
            </g>
          ))}
          
          {/* Y-axis */}
          <line x1="30" y1="0" x2="30" y2="180" stroke="rgba(0, 243, 255, 0.3)" strokeWidth="2"/>
          {/* X-axis */}
          <line x1="30" y1="180" x2="400" y2="180" stroke="rgba(0, 243, 255, 0.3)" strokeWidth="2"/>

          {/* Sample line chart */}
          <polyline
            points="30,140 80,110 130,90 180,100 230,80 280,60 330,70 380,50"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          
          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#00f3ff', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#a855f7', stopOpacity: 1 }} />
            </linearGradient>
          </defs>

          {/* Data points */}
          {[30, 80, 130, 180, 230, 280, 330, 380].map((x, i) => {
            const y = [140, 110, 90, 100, 80, 60, 70, 50][i];
            return (
              <circle
                key={`point-${i}`}
                cx={x}
                cy={y}
                r="3"
                fill="#00f3ff"
                strokeWidth="2"
                stroke="rgba(10, 14, 39, 0.9)"
              />
            );
          })}

          {/* Labels */}
          {['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8'].map((label, i) => (
            <text
              key={`label-${i}`}
              x={30 + i * 50}
              y="195"
              fontSize="10"
              fill="rgba(0, 243, 255, 0.5)"
              textAnchor="middle"
            >
              {label}
            </text>
          ))}
        </svg>
      </div>
      <div className="graph-footer">
        <div className="stat">
          <span className="stat-label">Average:</span>
          <span className="stat-value">68.5%</span>
        </div>
        <div className="stat">
          <span className="stat-label">Peak:</span>
          <span className="stat-value">85.3%</span>
        </div>
        <div className="stat">
          <span className="stat-label">Low:</span>
          <span className="stat-value">42.1%</span>
        </div>
      </div>
    </div>
  );

  return (
    <main className="insights-main glass-panel corner-brackets">
      <div className="main-content-header">
        <h2 className="main-title">[INSIGHTS_DASHBOARD]</h2>
        {selectedStates.length > 0 && (
          <div className="selected-info">
            <span className="info-label">Analyzing:</span>
            <span className="info-value">{selectedStates.join(', ')}</span>
          </div>
        )}
        {selectedStates.length === 0 && (
          <div className="no-selection">
            <span className="info-label">No State Selected</span>
            <span className="info-value">Showing general India data</span>
          </div>
        )}
      </div>

      <div className="content-area">
        {renderGraphPlaceholder()}
      </div>

      {selectedStates.length > 1 && (
        <div className="comparison-info">
          <h3 className="comparison-title">[COMPARISON_MODE]</h3>
          <p className="comparison-desc">
            Comparing {selectedStates.length} states across multiple metrics
          </p>
          <div className="comparison-metrics">
            <div className="metric">
              <span className="metric-label">Similarity:</span>
              <span className="metric-value">68%</span>
            </div>
            <div className="metric">
              <span className="metric-label">Key Differences:</span>
              <span className="metric-value">4</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
});

InsightsMainContent.displayName = 'InsightsMainContent';

export default InsightsMainContent;
