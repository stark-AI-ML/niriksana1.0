/**
 * GraphBuilder — Dynamic, Config-Driven Chart Renderer
 * 
 * SOLID Principles:
 *   - Single Responsibility: Only handles rendering, not data processing
 *   - Open/Closed: New chart types = new config entries, no JSX changes
 *   - Dependency Inversion: Depends on MergedResult interface, not concrete data classes
 * 
 * Props:
 *   chartData       — Array of Recharts data objects
 *   seriesKeys      — Primary data keys to render (e.g., state names)
 *   secondaryKeys   — Optional secondary keys (e.g., growth rates for dual-axis)
 *   xAxisKey         — Key for X-axis (e.g., "year" or "period")
 *   chartType       — 'line' | 'bar' | 'area' | 'composed'
 *   metadata        — { title, yAxisLabel, secondaryYAxisLabel, unit }
 *   height          — Chart height in pixels
 */

import React, { memo } from 'react';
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
  ResponsiveContainer,
} from 'recharts';

import NiriksanaTooltip from './NiriksanaTooltip';
import {
  SERIES_COLORS,
  GRID_STYLE,
  AXIS_STYLE,
  SECONDARY_AXIS_STYLE,
  CHART_MARGIN,
  CHART_MARGIN_DUAL_AXIS,
  LEGEND_STYLE,
  LINE_DEFAULTS,
  AREA_DEFAULTS,
  BAR_DEFAULTS,
  GRADIENTS,
  DEFAULT_CHART_HEIGHT,
} from './chartTheme';

// ─── Gradient Definitions SVG ───
// Defined once, reused across all chart types
const GradientDefs = () => (
  <defs>
    {Object.values(GRADIENTS).map((grad) => (
      <linearGradient
        key={grad.id}
        id={grad.id}
        x1={grad.x1} y1={grad.y1}
        x2={grad.x2} y2={grad.y2}
      >
        {grad.stops.map((stop, i) => (
          <stop
            key={i}
            offset={stop.offset}
            stopColor={stop.color}
            stopOpacity={stop.opacity}
          />
        ))}
      </linearGradient>
    ))}
  </defs>
);

// ─── Series Renderers ───
// These build the actual Recharts series elements from seriesKeys

function renderLinesSeries(seriesKeys, isMulti) {
  if (!isMulti) {
    // Single state: gradient stroke, thicker line
    return (
      <Line
        type="monotone"
        dataKey={seriesKeys[0]}
        stroke={`url(#${GRADIENTS.lineGradient.id})`}
        strokeWidth={3}
        dot={{ fill: SERIES_COLORS[0], r: 4 }}
        activeDot={{ r: 6 }}
        isAnimationActive={true}
        animationDuration={800}
        name={seriesKeys[0]}
      />
    );
  }

  return seriesKeys.map((key, idx) => (
    <Line
      key={key}
      type={LINE_DEFAULTS.type}
      dataKey={key}
      stroke={SERIES_COLORS[idx % SERIES_COLORS.length]}
      strokeWidth={LINE_DEFAULTS.strokeWidth}
      dot={{ fill: SERIES_COLORS[idx % SERIES_COLORS.length], r: LINE_DEFAULTS.dot.r }}
      activeDot={LINE_DEFAULTS.activeDot}
      isAnimationActive={LINE_DEFAULTS.isAnimationActive}
      animationDuration={LINE_DEFAULTS.animationDuration}
      name={key}
    />
  ));
}

function renderBarsSeries(seriesKeys, isMulti) {
  if (!isMulti) {
    return (
      <Bar
        dataKey={seriesKeys[0]}
        fill={`url(#${GRADIENTS.barGradient.id})`}
        name={seriesKeys[0]}
        opacity={BAR_DEFAULTS.opacity}
      />
    );
  }

  return seriesKeys.map((key, idx) => (
    <Bar
      key={key}
      dataKey={key}
      fill={SERIES_COLORS[idx % SERIES_COLORS.length]}
      opacity={BAR_DEFAULTS.opacity}
      name={key}
    />
  ));
}

function renderAreasSeries(seriesKeys, isMulti) {
  if (!isMulti) {
    return (
      <Area
        type="monotone"
        dataKey={seriesKeys[0]}
        stroke={SERIES_COLORS[0]}
        fill={`url(#${GRADIENTS.areaGradient.id})`}
        name={seriesKeys[0]}
        strokeWidth={AREA_DEFAULTS.strokeWidth}
      />
    );
  }

  return seriesKeys.map((key, idx) => (
    <Area
      key={key}
      type={AREA_DEFAULTS.type}
      dataKey={key}
      stroke={SERIES_COLORS[idx % SERIES_COLORS.length]}
      fill={SERIES_COLORS[idx % SERIES_COLORS.length]}
      fillOpacity={AREA_DEFAULTS.fillOpacity}
      strokeWidth={AREA_DEFAULTS.strokeWidth}
      name={key}
    />
  ));
}

function renderSecondaryAreas(secondaryKeys) {
  if (!secondaryKeys || secondaryKeys.length === 0) return null;

  return secondaryKeys.map((key, idx) => (
    <Area
      key={key}
      yAxisId="right"
      type="monotone"
      dataKey={key}
      stroke={SERIES_COLORS[idx % SERIES_COLORS.length]}
      fill={SERIES_COLORS[idx % SERIES_COLORS.length]}
      fillOpacity={0.15}
      strokeWidth={1}
      name={key.replace('_growthRate', ' Growth %')}
    />
  ));
}

// ─── Main GraphBuilder Component ───

const GraphBuilder = memo(({
  chartData,
  seriesKeys,
  secondaryKeys = [],
  xAxisKey = 'period',
  chartType = 'line',
  metadata = {},
  height = DEFAULT_CHART_HEIGHT,
}) => {
  // Guard: no data
  if (!chartData || chartData.length === 0 || !seriesKeys || seriesKeys.length === 0) {
    return (
      <div className="graph-canvas" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: `${height}px`,
        color: 'rgba(0, 243, 255, 0.5)',
        fontFamily: "'Courier New', monospace",
        fontSize: '0.8rem',
      }}>
        <span>[ NO DATA AVAILABLE ]</span>
      </div>
    );
  }

  const isMulti = seriesKeys.length > 1;
  const hasSecondary = secondaryKeys && secondaryKeys.length > 0;
  const margin = hasSecondary ? CHART_MARGIN_DUAL_AXIS : CHART_MARGIN;

  // Common chart children: grid, axes, tooltip, legend
  const commonChildren = (includeSecondaryAxis = false) => (
    <>
      <GradientDefs />
      <CartesianGrid {...GRID_STYLE} />
      <XAxis
        dataKey={xAxisKey}
        stroke={AXIS_STYLE.stroke}
        tick={AXIS_STYLE.tick}
      />
      <YAxis
        yAxisId={includeSecondaryAxis ? 'left' : undefined}
        stroke={AXIS_STYLE.stroke}
        tick={AXIS_STYLE.tick}
      />
      {includeSecondaryAxis && (
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke={SECONDARY_AXIS_STYLE.stroke}
          tick={SECONDARY_AXIS_STYLE.tick}
        />
      )}
      <Tooltip content={<NiriksanaTooltip unit={metadata.unit} />} />
      <Legend {...LEGEND_STYLE} />
    </>
  );

  // ─── Render by chart type ───
  switch (chartType) {
    case 'bar':
      return (
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={chartData} margin={margin}>
            {commonChildren(false)}
            {renderBarsSeries(seriesKeys, isMulti)}
          </BarChart>
        </ResponsiveContainer>
      );

    case 'area':
      return (
        <ResponsiveContainer width="100%" height={height}>
          <AreaChart data={chartData} margin={margin}>
            {commonChildren(false)}
            {renderAreasSeries(seriesKeys, isMulti)}
          </AreaChart>
        </ResponsiveContainer>
      );

    case 'composed':
      return (
        <ResponsiveContainer width="100%" height={height}>
          <ComposedChart data={chartData} margin={margin}>
            {commonChildren(hasSecondary)}
            {/* Primary axis: Lines for each state */}
            {seriesKeys.map((key, idx) => (
              <Line
                key={`line-${key}`}
                yAxisId={hasSecondary ? 'left' : undefined}
                type="monotone"
                dataKey={key}
                stroke={SERIES_COLORS[idx % SERIES_COLORS.length]}
                strokeWidth={LINE_DEFAULTS.strokeWidth}
                dot={{ fill: SERIES_COLORS[idx % SERIES_COLORS.length], r: LINE_DEFAULTS.dot.r }}
                name={key}
              />
            ))}
            {/* Secondary axis: Areas for growth rates (if available) */}
            {renderSecondaryAreas(secondaryKeys)}
            {/* Bars for single-state composed (no secondary data) */}
            {!isMulti && !hasSecondary && (
              <Bar
                dataKey={seriesKeys[0]}
                fill={`url(#${GRADIENTS.barGradient.id})`}
                name={`${seriesKeys[0]} (Bar)`}
                opacity={0.4}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      );

    default: // 'line'
      return (
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={chartData} margin={margin}>
            {commonChildren(false)}
            {renderLinesSeries(seriesKeys, isMulti)}
          </LineChart>
        </ResponsiveContainer>
      );
  }
});

GraphBuilder.displayName = 'GraphBuilder';

export default GraphBuilder;
