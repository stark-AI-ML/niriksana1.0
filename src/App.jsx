import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import LeftSidebar from './components/LeftSideBar'
import MainContent from './components/MainComponent';
import RightSidebar from './components/RightSideBar';

const App = () => {
  return (
    <div className="app-container">
      <Navbar />
      <LeftSidebar />
      <MainContent />
      <RightSidebar />
      
    </div>
  );
};

export default App;