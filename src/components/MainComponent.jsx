import React from 'react';
import './MainContent.css';
import IndiaCyberMap from './map/IndiaMap';

const MainContent = () => {
  return (
    <main className="main-content glass-panel corner-brackets">
      <div className="map-placeholder" id="hud-map">
        {/* Placeholder for actual map – will be replaced */}
        <div className="scan-line"></div>
        <div className="map-overlay">
          <IndiaCyberMap></IndiaCyberMap>
        </div>
        <div className="info-tooltip" style={{ display: 'none' }}></div>
        <div className="map-grid"></div>
      </div>
    </main>
  );
};

export default MainContent;