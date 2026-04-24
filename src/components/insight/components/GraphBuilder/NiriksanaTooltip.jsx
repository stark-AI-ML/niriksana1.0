/**
 * NiriksanaTooltip — Custom Recharts Tooltip Component
 * 
 * Extracted from the inline CustomTooltip in InsightsMainContent.jsx.
 * Reusable across all graph types with consistent OSINT styling.
 * 
 * Handles:
 * - Multi-state value display with color coding
 * - Number locale formatting
 * - Unit suffix display
 */

import React, { memo } from 'react';

const NiriksanaTooltip = memo(({ active, payload, label, unit }) => {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="custom-tooltip">
      <p className="tooltip-label">{label}</p>
      {payload.map((entry, index) => {
        // Format the value: locale string for numbers, raw otherwise
        const formattedValue =
          typeof entry.value === 'number'
            ? entry.value.toLocaleString('en-IN')
            : entry.value;

        // Append unit if provided and not empty
        const displayValue = unit ? `${formattedValue} ${unit}` : formattedValue;

        return (
          <p
            key={`${entry.name}-${index}`}
            style={{ color: entry.color, margin: '0.15rem 0', fontSize: '0.7rem' }}
          >
            {entry.name}: {displayValue}
          </p>
        );
      })}
    </div>
  );
});

NiriksanaTooltip.displayName = 'NiriksanaTooltip';

export default NiriksanaTooltip;
