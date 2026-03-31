import React from 'react';
import './MainContent.css';

const MainContent = () => {
  return (
    <main className="main-content glass-panel corner-brackets">
      <div className="map-placeholder" id="hud-map">
        {/* Placeholder for actual map – will be replaced */}
        <div className="scan-line"></div>
        <div className="map-overlay">
          <div className="coordinates">19.0760° N, 72.8777° E</div>
          <div className="cursor-crosshair"></div>
        </div>
        <div className="info-tooltip" style={{ display: 'none' }}></div>
        <div className="map-grid"></div>
      </div>
      <div className="map-stats">
        <div className="stat">ACTIVE TRACKS: 12</div>
        <div className="stat">DATA PACKETS: 3.4k/s</div>
      </div>
    </main>
  );
};

export default MainContent;