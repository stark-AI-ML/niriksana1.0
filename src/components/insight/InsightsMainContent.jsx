import React, { memo, useMemo, useState, useCallback } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import './InsightsMainContent.css';
import { useNiriksana } from '../../context/NiriksanaContext';
import { generateGraphData, generateStatistics, formatDataForExport } from './utils/graphData';
import { exportAsImage, exportAsPDF, exportAsJSON, printGraph } from './utils/exportUtils';

const STATE_COLORS = [
  '#00f3ff', '#a855f7', '#ec4899', '#22ff22', '#ff9f43',
  '#00cec9', '#6c5ce7', '#fd79a8', '#55efc4', '#fdcb6e',
];


const InsightsMainContent = memo(() => {
  const { selectedStates, activeGraphType, dataMode, setDataMode } = useNiriksana();
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [selectedChartType, setSelectedChartType] = useState('line');
  const [timeRange, setTimeRange] = useState(12);

  const graphData = useMemo(() => {
    return generateGraphData(activeGraphType, selectedStates, timeRange, dataMode);
  }, [activeGraphType, selectedStates, timeRange, dataMode]);

  const statistics = useMemo(() => {
    return generateStatistics(graphData.data, selectedStates);
  }, [graphData.data, selectedStates]);

  const CustomTooltip = useCallback(({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  }, []);

  // Multi-state line rendering
  const renderMultiStateLines = () => {
    return selectedStates.map((state, idx) => (
      <Line
        key={state}
        type="monotone"
        dataKey={state}
        stroke={STATE_COLORS[idx % STATE_COLORS.length]}
        strokeWidth={2}
        dot={{ fill: STATE_COLORS[idx % STATE_COLORS.length], r: 3 }}
        activeDot={{ r: 5 }}
        isAnimationActive={true}
        animationDuration={800}
      />
    ));
  };

  const renderMultiStateBars = () => {
    return selectedStates.map((state, idx) => (
      <Bar
        key={state}
        dataKey={state}
        fill={STATE_COLORS[idx % STATE_COLORS.length]}
        opacity={0.8}
      />
    ));
  };

  const renderMultiStateAreas = () => {
    return selectedStates.map((state, idx) => (
      <Area
        key={state}
        type="monotone"
        dataKey={state}
        stroke={STATE_COLORS[idx % STATE_COLORS.length]}
        fill={STATE_COLORS[idx % STATE_COLORS.length]}
        fillOpacity={0.15}
        strokeWidth={2}
      />
    ));
  };

  const renderChart = (height = 350) => {
    const isMulti = selectedStates.length > 1;
    const chartMargin = { top: 5, right: 30, left: 10, bottom: 5 };
    const combinedMargin = { top: 5, right: 80, left: 10, bottom: 5 };

    // For combined mode, use ComposedChart with dual Y-axes
    if (activeGraphType === 'gdp' && dataMode === 'combined' && !isMulti) {
      return (
        <ResponsiveContainer width="100%" height={height}>
          <ComposedChart data={graphData.data} margin={combinedMargin}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 243, 255, 0.1)" />
            <XAxis dataKey="period" stroke="rgba(0, 243, 255, 0.5)" tick={{ fontSize: 11 }} />
            <YAxis 
              yAxisId="left"
              stroke="rgba(0, 243, 255, 0.5)" 
              tick={{ fontSize: 11 }}
              label={{ value: 'GDP ($ Billion USD)', angle: -90, position: 'insideLeft' }}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              stroke="rgba(168, 85, 247, 0.5)" 
              tick={{ fontSize: 11 }}
              label={{ value: 'Growth Rate (%)', angle: 90, position: 'insideRight' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar 
              yAxisId="left"
              dataKey={`${selectedStates[0]}_gdp`} 
              fill="rgba(0, 243, 255, 0.6)" 
              name={`${selectedStates[0]} GDP`}
              opacity={0.8}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey={`${selectedStates[0]}_growth`} 
              stroke="rgba(168, 85, 247, 0.8)"
              strokeWidth={2}
              dot={{ fill: 'rgba(168, 85, 247, 0.8)', r: 4 }}
              name={`${selectedStates[0]} Growth Rate`}
            />
          </ComposedChart>
        </ResponsiveContainer>
      );
    }

    switch (selectedChartType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={graphData.data} margin={chartMargin}>
              <defs>
                <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.3} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 243, 255, 0.1)" />
              <XAxis dataKey="period" stroke="rgba(0, 243, 255, 0.5)" tick={{ fontSize: 11 }} />
              <YAxis stroke="rgba(0, 243, 255, 0.5)" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              {isMulti ? renderMultiStateBars() : <Bar dataKey="value" fill="url(#colorBar)" name={selectedStates[0] || 'Value'} />}
            </BarChart>
          </ResponsiveContainer>
        );

      case 'area':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <AreaChart data={graphData.data} margin={chartMargin}>
              <defs>
                <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 243, 255, 0.1)" />
              <XAxis dataKey="period" stroke="rgba(0, 243, 255, 0.5)" tick={{ fontSize: 11 }} />
              <YAxis stroke="rgba(0, 243, 255, 0.5)" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              {isMulti ? renderMultiStateAreas() : <Area type="monotone" dataKey="value" stroke="#00f3ff" fill="url(#colorArea)" name={selectedStates[0] || 'Value'} />}
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'composed':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <ComposedChart data={graphData.data} margin={chartMargin}>
              <defs>
                <linearGradient id="colorComposed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.3} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 243, 255, 0.1)" />
              <XAxis dataKey="period" stroke="rgba(0, 243, 255, 0.5)" tick={{ fontSize: 11 }} />
              <YAxis stroke="rgba(0, 243, 255, 0.5)" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              {isMulti ? (
                <>
                  {renderMultiStateBars()}
                  {renderMultiStateLines()}
                </>
              ) : (
                <>
                  <Bar dataKey="value" fill="url(#colorComposed)" name={selectedStates[0] || 'Value'} />
                  <Line type="monotone" dataKey="value" stroke="#00f3ff" strokeWidth={2} dot={{ fill: '#00f3ff', r: 3 }} name="Trend" />
                </>
              )}
            </ComposedChart>
          </ResponsiveContainer>
        );

      default: 
        return (
          <ResponsiveContainer width="100%" height={height}>
            <LineChart data={graphData.data} margin={chartMargin}>
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="100%" y2="0">
                  <stop offset="0%" stopColor="#00f3ff" stopOpacity={1} />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity={1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 243, 255, 0.1)" />

              <XAxis dataKey="period" stroke="rgba(0, 243, 255, 0.5)" tick={{ fontSize: 11 }} />
              <YAxis stroke="rgba(0, 243, 255, 0.5)" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              {isMulti ? renderMultiStateLines() : (
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="url(#colorGradient)"
                  strokeWidth={3}
                  dot={{ fill: '#00f3ff', r: 4 }}
                  activeDot={{ r: 6 }}
                  isAnimationActive={true}
                  animationDuration={800}
                  name={selectedStates[0] || 'Value'}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        );
    }
  };

  const handleExport = async (format) => {
    const timestamp = new Date().toISOString().split('T')[0];
    const baseFilename = `niriksana_${graphData.title.replace(/\s+/g, '_')}_${timestamp}`;

    switch (format) {
      case 'png':
        await exportAsImage('graph-container', `${baseFilename}.png`);
        break;
      case 'pdf':
        await exportAsPDF('graph-container', `${baseFilename}.pdf`);
        break;
      case 'json': {
        const exportData = formatDataForExport(graphData, statistics, selectedStates);
        exportAsJSON(exportData, `${baseFilename}.json`);
        break;
      }
      case 'print':
        printGraph('graph-container');
        break;
      default:
        break;
    }
    setShowExportMenu(false);
  };

  return (
    <main className="insights-main glass-panel corner-brackets">
      {/* Header Section */}
      <div className="main-content-header">
        <div className="header-left">
          <h2 className="main-title">[INSIGHTS_DASHBOARD]</h2>
          {selectedStates.length > 0 && (
            <div className="selected-info">
              <span className="info-label">Analyzing:</span>
              <span className="info-value">{selectedStates.join(', ')}</span>
            </div>
          )}
          {selectedStates.length === 0 && (
            <div className="no-selection">
              <span className="info-label">No State Selected</span>
              <span className="info-value">Showing general India data</span>
            </div>
          )}
        </div>

        <div className="header-actions">
          <button
            className="action-btn preview-btn"
            onClick={() => setShowFullPreview(true)}
            title="Full Preview"
          >
            <span className="btn-icon">⛶</span>
            <span className="btn-label">Preview</span>
          </button>

          <div className="export-menu-wrapper">
            <button
              className="action-btn export-btn"
              onClick={() => setShowExportMenu(!showExportMenu)}
              title="Export Graph"
            >
              <span className="btn-icon">💾</span>
              <span className="btn-label">Export</span>
            </button>

            {showExportMenu && (
              <div className="export-menu">
                <button className="export-option" onClick={() => handleExport('png')}>
                  <span className="option-icon">🖼️</span>
                  <span className="option-label">Export as PNG</span>
                </button>
                <button className="export-option" onClick={() => handleExport('pdf')}>
                  <span className="option-icon">📄</span>
                  <span className="option-label">Export as PDF</span>
                </button>
                <button className="export-option" onClick={() => handleExport('json')}>
                  <span className="option-icon">📋</span>
                  <span className="option-label">Export as JSON</span>
                </button>
                <button className="export-option" onClick={() => handleExport('print')}>
                  <span className="option-icon">🖨️</span>
                  <span className="option-label">Print</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chart Type & Time Range Controls */}
      <div className="controls-section">
        <div className="chart-types">
          <label className="control-label">Chart Type:</label>
          <div className="chart-buttons">
            {['line', 'bar', 'area', 'composed'].map(type => (
              <button
                key={type}
                className={`chart-type-btn ${selectedChartType === type ? 'active' : ''}`}
                onClick={() => setSelectedChartType(type)}
                title={`${type.charAt(0).toUpperCase() + type.slice(1)} Chart`}
              >
                {type === 'line' && '📈'}
                {type === 'bar' && '📊'}
                {type === 'area' && '📉'}
                {type === 'composed' && '⚙️'}
              </button>
            ))}
          </div>
        </div>

        <div className="time-range">
          <label className="control-label">Data Points:</label>
          <input
            type="range"
            min="6"
            max="24"
            value={timeRange}
            onChange={(e) => setTimeRange(Number(e.target.value))}
            className="range-slider"
          />
          <span className="time-value">{timeRange}</span>
        </div>

        {/* Data Mode Selector - Only show for GDP */}
        {activeGraphType === 'gdp' && (
          <div className="data-mode-selector">
            <label className="control-label">Data Mode:</label>
            <div className="mode-buttons">
              <button
                className={`mode-btn ${dataMode === 'normal' ? 'active' : ''}`}
                onClick={() => setDataMode('normal')}
                title="Show GDP Values"
              >
                💰 GDP
              </button>
              <button
                className={`mode-btn ${dataMode === 'growth' ? 'active' : ''}`}
                onClick={() => setDataMode('growth')}
                title="Show Growth Rate"
              >
                📊 Growth Rate
              </button>
              <button
                className={`mode-btn ${dataMode === 'combined' ? 'active' : ''}`}
                onClick={() => setDataMode('combined')}
                title="Show Both"
              >
                🔗 Combined
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Graph Container */}
      <div id="graph-container" className="content-area">
        <div className="graph-placeholder">
          <div className="graph-header">
            <span className="graph-icon">{graphData.icon}</span>
            <div className="graph-info">
              <h3 className="graph-title">{graphData.title}</h3>
              <p className="graph-description">{graphData.description}</p>
            </div>
          </div>

          <div className="graph-canvas">
            {renderChart()}
          </div>

          {/* Statistics Footer */}
          <div className="graph-footer">
            <div className="stat">
              <span className="stat-label">Average:</span>
              <span className="stat-value">{statistics.average}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Maximum:</span>
              <span className="stat-value">{statistics.maximum}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Minimum:</span>
              <span className="stat-value">{statistics.minimum}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Trend:</span>
              <span className="stat-value trend">{statistics.trend}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Info */}
      {selectedStates.length > 1 && (
        <div className="comparison-info">
          <h3 className="comparison-title">[COMPARISON_MODE]</h3>
          <p className="comparison-desc">
            Comparing {selectedStates.length} states across multiple metrics
          </p>
          <div className="comparison-metrics">
            <div className="metric">
              <span className="metric-label">States Selected:</span>
              <span className="metric-value">{selectedStates.length}</span>
            </div>
            <div className="metric">
              <span className="metric-label">Data Points:</span>
              <span className="metric-value">{statistics.dataPoints}</span>
            </div>
          </div>
        </div>
      )}

      {/* Full Preview Modal */}
      {showFullPreview && (
        <div className="fullscreen-modal" onClick={() => setShowFullPreview(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowFullPreview(false)} title="Close Preview">✕</button>
            <div className="modal-header">
              <h2>{graphData.title}</h2>
              <p>{graphData.description}</p>
            </div>
            <div className="modal-chart">
              {renderChart(500)}
            </div>
            <div className="modal-footer">
              <button className="modal-btn" onClick={() => { handleExport('png'); setShowFullPreview(false); }}>
                Export as Image
              </button>
              <button className="modal-btn" onClick={() => { handleExport('pdf'); setShowFullPreview(false); }}>
                Export as PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
});



InsightsMainContent.displayName = 'InsightsMainContent';

export default InsightsMainContent;
