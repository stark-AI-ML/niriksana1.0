/**
 * chartTheme.js — Centralized Visual Theme for All Charts
 * 
 * SOLID Principle: Single Responsibility
 * 
 * Every visual constant lives here. To change the dashboard's graph aesthetic,
 * edit this ONE file — no hunting through JSX or CSS.
 * 
 * Matches the existing OSINT/cyber theme from InsightsMainContent.css.
 */

// ─── Color Palette for Multi-State Series ───
export const SERIES_COLORS = [
  '#00f3ff',  // Cyan — primary accent
  '#a855f7',  // Purple
  '#ec4899',  // Pink
  '#22ff22',  // Neon Green
  '#ff9f43',  // Orange
  '#00cec9',  // Teal
  '#6c5ce7',  // Indigo
  '#fd79a8',  // Rose
  '#55efc4',  // Mint
  '#fdcb6e',  // Gold
];

// ─── Grid & Axis Styling ───
export const GRID_STYLE = {
  strokeDasharray: '3 3',
  stroke: 'rgba(0, 243, 255, 0.1)',
};

export const AXIS_STYLE = {
  stroke: 'rgba(0, 243, 255, 0.5)',
  tick: {
    fontSize: 11,
    fill: 'rgba(0, 243, 255, 0.5)',
  },
};

export const SECONDARY_AXIS_STYLE = {
  stroke: 'rgba(168, 85, 247, 0.5)',
  tick: {
    fontSize: 11,
    fill: 'rgba(168, 85, 247, 0.5)',
  },
};

// ─── Chart Margins ───
export const CHART_MARGIN = {
  top: 5,
  right: 30,
  left: 10,
  bottom: 5,
};

export const CHART_MARGIN_DUAL_AXIS = {
  top: 5,
  right: 60,
  left: 10,
  bottom: 5,
};

// ─── Tooltip Styling ───
export const TOOLTIP_STYLE = {
  contentStyle: {
    background: 'rgba(2, 8, 18, 0.96)',
    border: '1px solid rgba(0, 243, 255, 0.4)',
    borderLeft: '3px solid var(--accent-cyan, #00f3ff)',
    borderRadius: '4px',
    padding: '0.6rem 0.8rem',
    fontFamily: "'Courier New', monospace",
    fontSize: '0.75rem',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.6)',
  },
  labelStyle: {
    color: '#00f3ff',
    fontWeight: 700,
    marginBottom: '0.3rem',
    letterSpacing: '0.5px',
  },
  cursor: {
    stroke: 'rgba(0, 243, 255, 0.2)',
    strokeWidth: 2,
  },
};

// ─── Legend Styling ───
export const LEGEND_STYLE = {
  wrapperStyle: {
    paddingTop: '0.8rem',
    fontSize: '0.72rem',
    fontFamily: "'Courier New', monospace",
  },
};

// ─── Line Series Defaults ───
export const LINE_DEFAULTS = {
  strokeWidth: 2,
  dot: { r: 3 },
  activeDot: { r: 5 },
  type: 'monotone',
  isAnimationActive: true,
  animationDuration: 800,
};

// ─── Area Series Defaults ───
export const AREA_DEFAULTS = {
  strokeWidth: 2,
  fillOpacity: 0.15,
  type: 'monotone',
  isAnimationActive: true,
  animationDuration: 800,
};

// ─── Bar Series Defaults ───
export const BAR_DEFAULTS = {
  opacity: 0.8,
  isAnimationActive: true,
  animationDuration: 800,
};

// ─── Gradient Definitions ───
export const GRADIENTS = {
  // Single-state line gradient (horizontal)
  lineGradient: {
    id: 'niriksanaLineGradient',
    x1: '0', y1: '0', x2: '100%', y2: '0',
    stops: [
      { offset: '0%', color: '#00f3ff', opacity: 1 },
      { offset: '100%', color: '#a855f7', opacity: 1 },
    ],
  },
  // Single-state bar gradient (vertical)
  barGradient: {
    id: 'niriksanaBarGradient',
    x1: '0', y1: '0', x2: '0', y2: '1',
    stops: [
      { offset: '5%', color: '#00f3ff', opacity: 0.8 },
      { offset: '95%', color: '#a855f7', opacity: 0.3 },
    ],
  },
  // Single-state area gradient (vertical)
  areaGradient: {
    id: 'niriksanaAreaGradient',
    x1: '0', y1: '0', x2: '0', y2: '1',
    stops: [
      { offset: '5%', color: '#00f3ff', opacity: 0.8 },
      { offset: '95%', color: '#a855f7', opacity: 0.1 },
    ],
  },
  // Growth rate area gradient for composed charts
  growthGradient: {
    id: 'niriksanaGrowthGradient',
    x1: '0', y1: '0', x2: '0', y2: '1',
    stops: [
      { offset: '5%', color: '#a855f7', opacity: 0.4 },
      { offset: '95%', color: '#a855f7', opacity: 0.05 },
    ],
  },
};

// ─── Default Chart Height ───
export const DEFAULT_CHART_HEIGHT = 350;
