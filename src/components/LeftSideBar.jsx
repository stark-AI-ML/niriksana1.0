import React from 'react';
import './Sidebar.css';

const LeftSidebar = () => {
  return (
    <aside className="sidebar left glass-panel corner-brackets">
      <h3>[DATA_STREAMS]</h3>
      <ul className="filter-list">
        <li><span className="neon-bullet"></span> GEOSPATIAL</li>
        <li><span className="neon-bullet"></span> NETWORK_MAP</li>
        <li><span className="neon-bullet"></span> THREAT_INTEL</li>
        <li><span className="neon-bullet"></span> DARK_WEB</li>
      </ul>
      <div className="divider"></div>
      <div className="metric">
        <div className="metric-label">ACTIVE_NODES</div>
        <div className="metric-value">247</div>
      </div>
      <div className="metric">
        <div className="metric-label">ALERTS</div>
        <div className="metric-value alert">3</div>
      </div>
    </aside>
  );
};

export default LeftSidebar;