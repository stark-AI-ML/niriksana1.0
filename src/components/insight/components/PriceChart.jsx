import React, { memo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import './PriceChart.css';

const PriceChart = memo(({ data, title, lines, height = 250, colors }) => {
  if (!data || data.length === 0) {
    return (
      <div className="price-chart-empty">
        <p>No data available</p>
      </div>
    );
  }

  const defaultColors = {
    Wheat: '#00f3ff',
    Rice: '#00ff88',
    Corn: '#ffa500',
    petrol: '#ff6b9d',
  };

  const chartColors = { ...defaultColors, ...colors };

  return (
    <div className="price-chart-container">
      <div className="chart-header">
        <h4 className="chart-title">{title}</h4>
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(0, 243, 255, 0.1)"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            stroke="rgba(0, 243, 255, 0.3)"
            style={{ fontSize: '0.7rem' }}
            tick={{ fill: 'var(--text-dim)' }}
          />
          <YAxis
            stroke="rgba(0, 243, 255, 0.3)"
            style={{ fontSize: '0.7rem' }}
            tick={{ fill: 'var(--text-dim)' }}
            label={{ value: '₹', angle: -90, position: 'insideLeft', style: { fontSize: '0.7rem', fill: 'var(--text-dim)' } }}
          />
          <Tooltip
            contentStyle={{
              background: 'rgba(10, 14, 39, 0.95)',
              border: '1px solid rgba(0, 243, 255, 0.3)',
              borderRadius: '6px',
              padding: '0.8rem',
              fontSize: '0.75rem',
            }}
            labelStyle={{ color: 'var(--accent-cyan)', fontWeight: 'bold' }}
            cursor={{ stroke: 'rgba(0, 243, 255, 0.2)', strokeWidth: 2 }}
          />
          <Legend
            wrapperStyle={{ paddingTop: '1rem', fontSize: '0.75rem' }}
            iconType="line"
          />
          {lines.map((line) => (
            <Line
              key={line}
              type="monotone"
              dataKey={line}
              stroke={chartColors[line]}
              dot={false}
              strokeWidth={2}
              isAnimationActive={true}
              animationDuration={1000}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
});

PriceChart.displayName = 'PriceChart';

export default PriceChart;
