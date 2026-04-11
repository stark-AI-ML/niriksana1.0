import React from 'react';
import './Sidebar.css';

const LeftSidebar = () => {
  return (
    <aside className="sidebar left glass-panel corner-brackets">
      <h3>[Top_News]</h3>
   
      <div className="metric">
        <div className="metric-label">ALERTS</div>
        <div className="metric-value alert">3</div>
      </div>
    </aside>
  );
};

export default LeftSidebar;