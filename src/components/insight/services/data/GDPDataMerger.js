/**
 * GDPDataMerger — Concrete DataMerger for Real GDP Data
 * 
 * SOLID Principle: Single Responsibility + Open/Closed
 * 
 * - Reads from gdpFull.json (real RBI/MOSPI data)
 * - Filters states by the user's selectedStateNames
 * - Produces Recharts-ready rows: { year, StateName: gdpInUSD, StateName_growthRate }
 * - seriesKeys = state names (for Line/Bar primary axis)
 * - secondaryKeys = state_growthRate keys (for Area on secondary axis in Composed charts)
 * 
 * To the GraphBuilder, this is just another MergedResult — it doesn't know or care
 * that the data is "real" vs "mock".
 */

import DataMerger from './DataMerger';
import gdpData from '../../utils/gdpFull.json';

class GDPDataMerger extends DataMerger {
  constructor() {
    super();
    // Cache the full states array from the JSON
    this._allStates = gdpData.IndiaGDP.states;
  }

  /**
   * merge — Filter and merge GDP data for selected states.
   * 
   * @param {*} _rawData — Unused; this merger owns its data source (gdpFull.json)
   * @param {string[]} selectedStateNames — e.g., ["Uttar Pradesh", "Maharashtra"]
   * @returns {MergedResult}
   */
  merge(_rawData, selectedStateNames) {
    // Step 1: Find matching state objects by name
    const matchedStates = this._findStates(selectedStateNames);

    // If no states matched, return empty result
    if (matchedStates.length === 0) {
      return {
        chartData: [],
        seriesKeys: [],
        secondaryKeys: [],
        xAxisKey: 'year',
      };
    }

    // Step 2: Determine the common year range across all selected states
    // Use the minimum length so we don't get undefined rows
    const minLength = Math.min(
      ...matchedStates.map((s) => s.yearWiseData.length)
    );

    // Step 3: Build Recharts-compatible merged rows
    const chartData = [];
    const seriesKeys = matchedStates.map((s) => s.stateName);
    const secondaryKeys = matchedStates.map((s) => `${s.stateName}_growthRate`);

    for (let i = 0; i < minLength; i++) {
      const row = {};

      for (let j = 0; j < matchedStates.length; j++) {
        const stateEntry = matchedStates[j];
        const yearData = stateEntry.yearWiseData[i];

        // X-axis: year (same across all states for row i)
        row.year = yearData.year;

        // Primary series: GDP in USD (left Y-axis)
        row[stateEntry.stateName] = yearData.gdpInUSD;

        // Secondary series: Growth Rate % (right Y-axis for composed charts)
        row[`${stateEntry.stateName}_growthRate`] = yearData.growthRate;
      }

      chartData.push(row);
    }

    return {
      chartData,
      seriesKeys,
      secondaryKeys,
      xAxisKey: 'year',
    };
  }

  /**
   * getMetadata — GDP-specific display metadata.
   * @returns {MetricMetadata}
   */
  getMetadata() {
    return {
      title: 'GDP Growth Rate',
      description: 'State-wise Gross Domestic Product (real data from RBI/MOSPI)',
      icon: '📈',
      unit: 'USD Mn',
      yAxisLabel: 'GDP (USD Mn)',
      secondaryYAxisLabel: 'Growth Rate (%)',
      dataSource: 'real',
    };
  }

  /**
   * _findStates — Look up state objects by name from the cached dataset.
   * Case-insensitive matching for robustness.
   * 
   * @param {string[]} names
   * @returns {Object[]} — Matching state objects from gdpFull.json
   * @private
   */
  _findStates(names) {
    if (!names || names.length === 0) return [];

    const lowerNames = names.map((n) => n.toLowerCase());
    return this._allStates.filter((state) =>
      lowerNames.includes(state.stateName.toLowerCase())
    );
  }
}

export default GDPDataMerger;
