/**
 * DataMerger — Abstract Base Class
 * 
 * SOLID Principle: Single Responsibility + Liskov Substitution
 * 
 * Every data type (GDP, literacy, inflation, etc.) needs its own merge logic
 * because raw data shapes differ. But the OUTPUT contract is uniform so that
 * GraphBuilder never needs to know which dataset it's rendering.
 * 
 * Contract:
 *   merge(rawData, selectedStateNames) → MergedResult
 *   getMetadata() → MetricMetadata
 * 
 * MergedResult shape:
 *   {
 *     chartData: Array<Object>  — Recharts-ready data rows
 *     seriesKeys: string[]      — Primary data keys (e.g., state names)
 *     secondaryKeys: string[]   — Optional secondary keys (e.g., growth rates)
 *     xAxisKey: string          — Key used on X-axis (e.g., "year", "period")
 *   }
 * 
 * MetricMetadata shape:
 *   {
 *     title: string,
 *     description: string,
 *     icon: string,
 *     unit: string,
 *     yAxisLabel: string,
 *     dataSource: 'real' | 'mock'
 *   }
 */

import StatsCalculator from './StatsCalculator';

class DataMerger {
  constructor() {
    // Guard against direct instantiation of the abstract class
    if (new.target === DataMerger) {
      throw new Error(
        'DataMerger is abstract and cannot be instantiated directly. ' +
        'Create a subclass (e.g., GDPDataMerger) instead.'
      );
    }
  }

  /**
   * merge — Transform raw source data into a Recharts-compatible format.
   * 
   * @param {*} rawData — The raw data source (shape depends on subclass)
   * @param {string[]} selectedStateNames — States currently selected by user
   * @returns {MergedResult}
   * 
   * MUST be overridden by subclasses.
   */
  merge(rawData, selectedStateNames) {
    throw new Error(
      `${this.constructor.name}.merge() is not implemented. ` +
      'Subclasses must override this method.'
    );
  }

  /**
   * getMetadata — Return display metadata for this data type.
   * 
   * @returns {MetricMetadata}
   * 
   * MUST be overridden by subclasses.
   */
  getMetadata() {
    throw new Error(
      `${this.constructor.name}.getMetadata() is not implemented. ` +
      'Subclasses must override this method.'
    );
  }

  /**
   * computeStatistics — Calculate statistics from merged chart data.
   * 
   * This is a CONCRETE method shared by all subclasses (Template Method pattern).
   * Delegates to StatsCalculator for the actual math.
   * 
   * @param {Object[]} chartData — Recharts-ready data array
   * @param {string[]} seriesKeys — Keys to compute statistics for
   * @returns {StatisticsResult}
   */
  computeStatistics(chartData, seriesKeys) {
    return StatsCalculator.compute(chartData, seriesKeys);
  }
}

export default DataMerger;
