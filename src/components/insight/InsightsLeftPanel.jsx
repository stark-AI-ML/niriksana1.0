import React, { memo, useState } from 'react';
import './InsightsPanel.css';
import { useNiriksana } from '../../context/NiriksanaContext';

const InsightsLeftPanel = memo(() => {
  const { selectedStates, activeGraphType, setActiveGraphType } = useNiriksana();
  const [expandedSection, setExpandedSection] = useState('economy');

  const sections = [
    {
      id: 'overview',
      title: 'OVERVIEW',
      items: [
        { id: 'population', label: 'Population Stats', icon: '👥' },
        { id: 'area', label: 'Area & Geography', icon: '🗺️' },
        { id: 'climate', label: 'Climate Data', icon: '🌡️' },
        { id: 'religion', label: 'Religion Demographics', icon: '🛕' },
      ]
    },
    {
      id: 'agriculture',
      title: 'AGRICULTURE',
      items: [
        { id: 'crop-yield', label: 'Crop Yield Trends', icon: '🌾' },
        { id: 'soil', label: 'Soil Quality', icon: '🪨' },
        { id: 'irrigation', label: 'Irrigation Status', icon: '💧' }
      ]
    },
    {
      id: 'economy',
      title: 'ECONOMY',
      items: [
        { id: 'gdp', label: 'GDP Growth', icon: '📈' },
        { id: 'employment', label: 'Employment Rate', icon: '💼' },
        { id: 'trade', label: 'Trade Volume', icon: '📊' }
      ]
    },
    {
      id: 'infrastructure',
      title: 'INFRASTRUCTURE',
      items: [
        { id: 'roads', label: 'Road Network', icon: '🛣️' },
        { id: 'power', label: 'Power Generation', icon: '⚡' },
        { id: 'industry', label: 'Industries', icon: '🏭' }
      ]
    }
  ];

  const toggleSection = (id) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  const handleItemClick = (id) => {
    setActiveGraphType(id);
  };

  return (
    <aside className="insights-panel left glass-panel corner-brackets">
      <h2 className="panel-title">[ASPECT_ANALYSIS]</h2>
      <div className="sections-container">
        {sections.map(section => (
          <div key={section.id} className="section">
            <button
              className={`section-header ${expandedSection === section.id ? 'active' : ''}`}
              onClick={() => toggleSection(section.id)}
            >
              <span className="section-label">{section.title}</span>
              <svg className="toggle-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M7 10l5 5 5-5z"/>
              </svg>
            </button>
            {expandedSection === section.id && (
              <div className="section-items">
                {section.items.map(item => (
                  <button
                    key={item.id}
                    className={`item-btn ${activeGraphType === item.id ? 'active' : ''}`}
                    onClick={() => handleItemClick(item.id)}
                  >
                    <span className="item-icon">{item.icon}</span>
                    <span className="item-label">{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="panel-footer">
        <div className="info-badge">
          <span className="badge-label">States:</span>
          <span className="badge-value">
            {selectedStates.length === 0 ? 'None Selected' : selectedStates.length}
          </span>
        </div>
      </div>
    </aside>
  );
});

InsightsLeftPanel.displayName = 'InsightsLeftPanel';

export default InsightsLeftPanel;
