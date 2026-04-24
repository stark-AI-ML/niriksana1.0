/**
 * DataMergerFactory — Factory + Registry Pattern
 * 
 * SOLID Principle: Open/Closed + Dependency Inversion
 * 
 * Central point for getting the right DataMerger based on metric type.
 * 
 * HOW TO ADD A NEW REAL DATA SOURCE:
 * ──────────────────────────────────
 * 1. Create your merger: `LiteracyDataMerger extends DataMerger`
 * 2. Import it here
 * 3. Add to the registry: `'literacy': LiteracyDataMerger`
 * 4. Done — InsightsMainContent and GraphBuilder don't change at all.
 * 
 * Any metric NOT in the registry automatically gets MockDataMerger,
 * so existing mock-data metrics always work.
 */

import GDPDataMerger from './GDPDataMerger';
import MockDataMerger from './MockDataMerger';

class DataMergerFactory {
  /**
   * Registry of metric types that have real data mergers.
   * Key: metric ID (matches activeGraphType from NiriksanaContext)
   * Value: DataMerger subclass constructor
   * 
   * @private
   */
  static _registry = {
    'gdp': GDPDataMerger,
    // ──── Future real data mergers go here ────
    // 'literacy': LiteracyDataMerger,
    // 'inflation': InflationDataMerger,
    // 'sex-ratio': SexRatioDataMerger,
    // 'tax': TaxDataMerger,
    // 'revenue': RevenueDataMerger,
    // 'institutes': InstitutesDataMerger,
    // 'enrollment': EnrollmentDataMerger,
    // 'household-survey': HouseholdSurveyDataMerger,
  };

  /**
   * Cache of instantiated mergers to avoid re-creating on every render.
   * @private
   */
  static _cache = {};

  /**
   * getMerger — Get the appropriate DataMerger instance for a metric.
   * 
   * @param {string} metricType — The metric ID (e.g., 'gdp', 'employment')
   * @returns {DataMerger} — An instance of the appropriate subclass
   */
  static getMerger(metricType) {
    // Check if we have a registered real-data merger
    const MergerClass = DataMergerFactory._registry[metricType];

    if (MergerClass) {
      // Cache real-data mergers by class name (they're stateless singletons)
      const key = MergerClass.name;
      if (!DataMergerFactory._cache[key]) {
        DataMergerFactory._cache[key] = new MergerClass();
      }
      return DataMergerFactory._cache[key];
    }

    // Fallback: MockDataMerger for unregistered metrics
    // Cache by metric type since each MockDataMerger is parameterized
    const mockKey = `mock_${metricType}`;
    if (!DataMergerFactory._cache[mockKey]) {
      DataMergerFactory._cache[mockKey] = new MockDataMerger(metricType);
    }
    return DataMergerFactory._cache[mockKey];
  }

  /**
   * hasRealData — Check if a metric has a real data merger registered.
   * Useful for UI indicators (e.g., showing "REAL" vs "MOCK" badge).
   * 
   * @param {string} metricType
   * @returns {boolean}
   */
  static hasRealData(metricType) {
    return metricType in DataMergerFactory._registry;
  }

  /**
   * register — Dynamically register a new merger at runtime.
   * Useful for plugin-style data loading in the future.
   * 
   * @param {string} metricType
   * @param {typeof DataMerger} MergerClass
   */
  static register(metricType, MergerClass) {
    DataMergerFactory._registry[metricType] = MergerClass;
    // Clear cache so the new merger is used on next getMerger() call
    delete DataMergerFactory._cache[`mock_${metricType}`];
  }
}

export default DataMergerFactory;
