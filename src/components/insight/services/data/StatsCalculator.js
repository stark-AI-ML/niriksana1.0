/**
 * StatsCalculator — Pure Statistics Utility
 * 
 * SOLID Principle: Single Responsibility
 * 
 * Handles all statistical computation for any dataset.
 * Completely decoupled from data source or rendering concerns.
 * 
 * StatisticsResult shape:
 *   {
 *     average: string,
 *     maximum: string,
 *     minimum: string,
 *     trend: string,       — e.g., "↑ +12.5%" or "↓ -3.2%"
 *     dataPoints: number
 *   }
 */

class StatsCalculator {
  /**
   * compute — Calculate comprehensive statistics from chart data.
   * 
   * @param {Object[]} chartData — Array of data points (Recharts rows)
   * @param {string[]} seriesKeys — Which keys in each row hold numeric values
   * @returns {StatisticsResult}
   */
  static compute(chartData, seriesKeys) {
    // Safety: handle empty/invalid input
    if (!chartData || chartData.length === 0 || !seriesKeys || seriesKeys.length === 0) {
      return StatsCalculator._emptyResult();
    }

    // Collect all numeric values across all series keys
    const allValues = [];
    chartData.forEach((point) => {
      seriesKeys.forEach((key) => {
        const val = point[key];
        if (val !== undefined && val !== null && typeof val === 'number' && !isNaN(val)) {
          allValues.push(val);
        }
      });
    });

    if (allValues.length === 0) {
      return StatsCalculator._emptyResult();
    }

    const avg = allValues.reduce((sum, v) => sum + v, 0) / allValues.length;
    const max = Math.max(...allValues);
    const min = Math.min(...allValues);

    // Trend: compare first half average to second half average
    const trend = StatsCalculator._computeTrend(allValues);

    return {
      average: StatsCalculator._formatNumber(avg),
      maximum: StatsCalculator._formatNumber(max),
      minimum: StatsCalculator._formatNumber(min),
      trend,
      dataPoints: chartData.length,
    };
  }

  /**
   * _computeTrend — Compare first-half vs second-half averages.
   * 
   * @param {number[]} values
   * @returns {string} — Formatted trend string like "↑ +12.5%" or "↓ -3.2%"
   * @private
   */
  static _computeTrend(values) {
    if (values.length < 2) return 'N/A';

    const half = Math.floor(values.length / 2);
    const firstHalf = values.slice(0, half);
    const secondHalf = values.slice(half);

    const firstAvg = firstHalf.reduce((s, v) => s + v, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((s, v) => s + v, 0) / secondHalf.length;

    // Guard against division by zero
    if (firstAvg === 0) return 'N/A';

    const pctChange = ((secondAvg - firstAvg) / Math.abs(firstAvg)) * 100;
    const formatted = pctChange.toFixed(1);

    return pctChange >= 0
      ? `↑ +${formatted}%`
      : `↓ ${formatted}%`;
  }

  /**
   * _formatNumber — Smart number formatting.
   * Large numbers get abbreviated; small numbers keep decimals.
   * 
   * @param {number} num
   * @returns {string}
   * @private
   */
  static _formatNumber(num) {
    if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(2) + 'M';
    }
    if (num >= 1_000) {
      return num.toLocaleString('en-IN', { maximumFractionDigits: 1 });
    }
    return num.toFixed(2);
  }

  /**
   * _emptyResult — Return N/A result for empty data.
   * @returns {StatisticsResult}
   * @private
   */
  static _emptyResult() {
    return {
      average: 'N/A',
      maximum: 'N/A',
      minimum: 'N/A',
      trend: 'N/A',
      dataPoints: 0,
    };
  }
}

export default StatsCalculator;
