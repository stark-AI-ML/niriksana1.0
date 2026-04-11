import React from 'react';
import './MainContent.css';
import IndiaCyberMap from './map/IndiaMap';

const MainContent = () => {
  return (
    <div className="map-placeholder" id="hud-map">
      <IndiaCyberMap />
      <div className="info-tooltip" style={{ display: 'none' }}></div>
      <div className="map-grid"></div>
    </div>
  );
};

export default MainContent;