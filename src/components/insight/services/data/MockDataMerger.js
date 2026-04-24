/**
 * MockDataMerger — Concrete DataMerger for Mock/Seeded Data
 * 
 * SOLID Principle: Open/Closed — existing mock data flows are preserved
 * by wrapping them in the new DataMerger interface.
 * 
 * This merger wraps the existing `graphData.js` generator so that all
 * metrics without real data (employment, trade, population, etc.)
 * continue to work exactly as before.
 * 
 * When you eventually add real data for a metric (e.g., literacy),
 * you create a new LiteracyDataMerger and register it in the Factory.
 * This merger will no longer be used for that metric — zero code changes here.
 */

import DataMerger from './DataMerger';
import { generateGraphData } from '../../utils/graphData';

class MockDataMerger extends DataMerger {
  /**
   * @param {string} metricType — The metric ID (e.g., 'employment', 'trade')
   */
  constructor(metricType) {
    super();
    this._metricType = metricType;
  }

  /**
   * merge — Generate mock data and convert to MergedResult format.
   * 
   * @param {*} _rawData — Unused; mock data is generated internally
   * @param {string[]} selectedStateNames — States selected by user
   * @param {number} timeRange — Number of data points (from slider)
   * @returns {MergedResult}
   */
  merge(_rawData, selectedStateNames, timeRange = 12) {
    // Use the existing mock generator
    const generated = generateGraphData(
      this._metricType,
      selectedStateNames,
      timeRange
    );

    // The mock generator returns: { data, states, title, description, ... }
    // data shape: [{ period, StateName: value, value: singleStateValue }, ...]
    const states = generated.states;
    const isMulti = states.length > 1;

    // Build seriesKeys: for multi-state, use state names; for single, use 'value'
    const seriesKeys = isMulti ? [...states] : ['value'];

    return {
      chartData: generated.data,
      seriesKeys,
      secondaryKeys: [],  // Mock data doesn't have secondary series
      xAxisKey: 'period',
    };
  }

  /**
   * getMetadata — Pull metadata from the existing METRIC_CONFIG.
   * @returns {MetricMetadata}
   */
  getMetadata() {
    // Use generateGraphData to get the config-derived metadata
    const generated = generateGraphData(this._metricType, [], 1);

    return {
      title: generated.title,
      description: generated.description,
      icon: generated.icon,
      unit: generated.unit,
      yAxisLabel: generated.yAxisLabel,
      dataSource: 'mock',
    };
  }
}

export default MockDataMerger;
