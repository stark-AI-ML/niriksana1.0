import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

const NiriksanaContext = createContext(null);

export const DATA_CATEGORIES = [
  { id: 'gdp', label: 'GDP Growth', icon: '📈', section: 'economy' },
  { id: 'employment', label: 'Employment Rate', icon: '💼', section: 'economy' },
  { id: 'trade', label: 'Trade Volume', icon: '📊', section: 'economy' },
  { id: 'population', label: 'Population Stats', icon: '👥', section: 'overview' },
  { id: 'area', label: 'Area & Geography', icon: '🗺️', section: 'overview' },
  { id: 'climate', label: 'Climate Data', icon: '🌡️', section: 'overview' },
  { id: 'crop-yield', label: 'Crop Yield Trends', icon: '🌾', section: 'agriculture' },
  { id: 'soil', label: 'Soil Quality', icon: '🪨', section: 'agriculture' },
  { id: 'irrigation', label: 'Irrigation Status', icon: '💧', section: 'agriculture' },
  { id: 'roads', label: 'Road Network', icon: '🛣️', section: 'infrastructure' },
  { id: 'power', label: 'Power Generation', icon: '⚡', section: 'infrastructure' },
  { id: 'industry', label: 'Industries', icon: '🏭', section: 'infrastructure' },
  { id: 'religion', label: 'Religion Demographics', icon: '🛕', section: 'overview' },
];

export const QUICK_DATA_OPTIONS = [
  { id: 'gdp', label: 'GDP Growth', icon: '📈' },
  { id: 'trade', label: 'Economics', icon: '💰' },
  { id: 'population', label: 'Population', icon: '👥' },
  { id: 'religion', label: 'Religion', icon: '🛕' },
  { id: 'crop-yield', label: 'Agriculture', icon: '🌾' },
  { id: 'power', label: 'Infrastructure', icon: '⚡' },
  { id: 'climate', label: 'Climate', icon: '🌡️' },
];

export function NiriksanaProvider({ children }) {
  const [selectedStates, setSelectedStates] = useState(['Uttar Pradesh']);
  const [activeGraphType, setActiveGraphType] = useState('gdp');
  const [comparisonMode, setComparisonMode] = useState('unified');
  const [dataMode, setDataMode] = useState('normal'); // 'normal' | 'growth' | 'combined'

  const toggleState = useCallback((stateName) => {
    setSelectedStates((prev) => {
      if (prev.includes(stateName)) {
        // Don't allow deselecting the last state
        if (prev.length === 1) return prev;
        return prev.filter((s) => s !== stateName);
      }
      return [...prev, stateName];
    });
  }, []);

  const addState = useCallback((stateName) => {
    setSelectedStates((prev) => {
      if (prev.includes(stateName)) return prev;
      return [...prev, stateName];
    });
  }, []);

  const removeState = useCallback((stateName) => {
    setSelectedStates((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((s) => s !== stateName);
    });
  }, []);

  const clearStates = useCallback(() => {
    setSelectedStates(['Uttar Pradesh']);
  }, []);

  const value = useMemo(() => ({
    selectedStates,
    setSelectedStates,
    activeGraphType,
    setActiveGraphType,
    comparisonMode,
    setComparisonMode,
    dataMode,
    setDataMode,
    toggleState,
    addState,
    removeState,
    clearStates,
  }), [selectedStates, activeGraphType, comparisonMode, dataMode, toggleState, addState, removeState, clearStates]);

  return (
    <NiriksanaContext.Provider value={value}>
      {children}
    </NiriksanaContext.Provider>
  );
}

export function useNiriksana() {
  const context = useContext(NiriksanaContext);
  if (!context) {
    throw new Error('useNiriksana must be used within a NiriksanaProvider');
  }
  return context;
}

export default NiriksanaContext;
