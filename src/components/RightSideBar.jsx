import React from 'react';
import './Sidebar.css'; // reuse

const RightSidebar = () => {
  // Simulated terminal logs – static for demo
  const logs = [
    { time: '14:32:11', type: 'INFO', msg: 'System initialized.' },
    { time: '14:32:17', type: 'DATA', msg: 'Fetching geospatial feeds...' },
    { time: '14:32:24', type: 'ALERT', msg: 'Unusual traffic detected.', critical: true },
    { time: '14:32:31', type: 'INFO', msg: 'Map render complete.' },
    { time: '14:32:45', type: 'DATA', msg: 'Packet analysis running.' },
  ];

  return (
    <aside className="sidebar right glass-panel corner-brackets">
      <h3>[TERMINAL_LOG]</h3>
      <div className="log-container">
       
        <div className="log-input-line">
          <span className="prompt">&gt;</span>
          <span className="cursor-blink">_</span>
        </div>
      </div>
    </aside>
  );
};

export default RightSidebar;