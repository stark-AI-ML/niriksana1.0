import React from 'react';
import './Sidebar.css'; // reuse

const RightSidebar = () => {


  return (
    <aside className="sidebar right glass-panel corner-brackets">
      <h3>[TERMINAL_LOG]</h3>
      <div className="log-container">
       
 
          <span className="cursor-blink">_</span>
      
      </div>
    </aside>
  );
};

export default RightSidebar;