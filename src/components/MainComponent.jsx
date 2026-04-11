import React, { useState, useRef, useCallback } from 'react';
import './MainContent.css';
import IndiaCyberMap from './map/IndiaMap';

const MainContent = () => {


  return (
    
      <div className="map-placeholder" id="hud-map">
        {/* Placeholder for actual map – will be replaced */}
        {/* <div className="scan-line"></div> - i will remove this scan line if i think of */}
        <IndiaCyberMap />
        <div className="info-tooltip" style={{ display: 'none' }}></div>
        <div className="map-grid"></div>
      </div>

  );
};

export default MainContent;