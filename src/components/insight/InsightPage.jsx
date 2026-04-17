import React, { useRef } from 'react';
import { useNiriksana } from '../../context/NiriksanaContext';
import InsightsSelectedStatesBar from './InsightsSelectedStatesBar';
import InsightsTopBar from './InsightsTopBar';
import InsightsLeftPanel from './InsightsLeftPanel';
import InsightsMainContent from './InsightsMainContent';
import InsightsRightPanel from './InsightsRightPanel';
import './InsightPage.css';

const InsightPage = React.forwardRef((props, ref) => {
  const { selectedStates } = useNiriksana();
  const selectedStatesRef = useRef(null);

  // Merge the forwarded ref with the local ref for the selected-states bar
  const handleRef = (node) => {
    selectedStatesRef.current = node;
    if (typeof ref === 'function') {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  return (
    <section className="insight-page" id="insight-section">
      <div className="insight-page-inner">
        <InsightsTopBar />
        <InsightsSelectedStatesBar ref={handleRef} />
        <div className="insight-body">
          <InsightsLeftPanel />
          <InsightsMainContent />
          <InsightsRightPanel />
        </div>
      </div>
    </section>
  );
});

InsightPage.displayName = 'InsightPage';

export default InsightPage;

