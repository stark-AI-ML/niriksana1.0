import React, { useRef, useCallback } from 'react';
import './App.css';
import { NiriksanaProvider } from './context/NiriksanaContext';
import Navbar from './components/Navbar';
import LeftSidebar from './components/LeftSideBar';
import MainContent from './components/MainComponent';
import RightSidebar from './components/RightSideBar';
import InsightPage from './components/insight/InsightPage';
import ReligionComposedChart from './components/insight/utils/delete';

const App = () => {
  const insightRef = useRef(null);
  const mapSectionRef = useRef(null);

  const scrollToInsights = useCallback(() => {
    insightRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const scrollToMap = useCallback(() => {
    mapSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <NiriksanaProvider>
      <div className="app">
        <Navbar onInsightsClick={scrollToInsights} />

        <div className="app-scroll-container">
          {/* Page 1: Map Section */}
          <section className="page-section map-section" ref={mapSectionRef}>
            <div className="main-container">
              <LeftSidebar />
              <MainContent />
              <RightSidebar />
            </div>
          </section>

          {/* Page 2: Insight Section */}
          <InsightPage ref={insightRef} />
        </div>

        {/* Scroll Navigation */}
        <div className="scroll-navigation">
          <button
            className="scroll-to-top-btn"
            onClick={scrollToMap}
            title="Back to Map"
          >
            ↑
          </button>
          <button
            className="scroll-to-insights-btn"
            onClick={scrollToInsights}
            title="Go to Insights"
          >
            ↓
          </button>
        </div>

        <ReligionComposedChart></ReligionComposedChart>
      </div>
      
    </NiriksanaProvider>
  );
};

export default App;