/**
 * Generate realistic price trend data for the last N months
 * In production, this would fetch from a real API
 */

const CROPS = ["Wheat", "Rice", "Corn"];

// Base prices (in ₹ per quintal)
const BASE_PRICES = {
  Wheat: 2400,
  Rice: 3100,
  Corn: 1850,
};

// Generate random fluctuation within a range
const getRandomFluctuation = (basePrice, volatility = 0.05) => {
  const change = (Math.random() - 0.5) * 2 * volatility * basePrice;
  return basePrice + change;
};

/**
 * Generate monthly data for crops over the last N months
 * @param {number} months - Number of months of historical data (default: 6)
 * @returns {Object} - Object with crop names as keys and array of price data as values
 */
export const generateMandiPriceData = (months = 6) => {
  const data = {};
  const today = new Date();

  CROPS.forEach((crop) => {
    const priceHistory = [];
    const basePrice = BASE_PRICES[crop];
    let currentBasePrice = basePrice;

    // Generate data for last N months
    for (let i = months - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setMonth(date.getMonth() - i);

      // Add a slight trend
      currentBasePrice += (Math.random() - 0.45) * 100;
      const price = Math.round(getRandomFluctuation(currentBasePrice, 0.08));

      priceHistory.push({
        date: date.toLocaleDateString("en-US", {
          month: "short",
          year: "2-digit",
        }),
        dateObj: date,
        price: Math.max(price, basePrice * 0.8), // Don't go below 80% of base
        displayPrice: `₹${price}/qt`,
      });
    }

    data[crop] = priceHistory;
  });

  return data;
};

/**
 * Generate petrol price data for the last N months
 * @param {number} months - Number of months of historical data (default: 6)
 * @returns {Array} - Array of petrol price data points
 */
export const generatePetrolPriceData = (months = 6) => {
  const priceHistory = [];
  const today = new Date();
  const basePrice = 98.5;
  let currentBasePrice = basePrice;

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setMonth(date.getMonth() - i);

    // Add trend
    currentBasePrice += (Math.random() - 0.48) * 1.5;
    const price =
      Math.round(getRandomFluctuation(currentBasePrice, 0.05) * 100) / 100;

    priceHistory.push({
      date: date.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      }),
      dateObj: date,
      price: Math.max(price, basePrice * 0.85),
      displayPrice: `₹${price.toFixed(2)}/L`,
    });
  }

  return priceHistory;
};

/**
 * Get current price and percentage change
 * @param {Array} priceData - Array of price data points
 * @returns {Object} - Current price, previous price, and percentage change
 */
export const getCurrentPriceInfo = (priceData) => {
  if (!priceData || priceData.length === 0) {
    return { current: 0, previous: 0, change: 0 };
  }

  const current = priceData[priceData.length - 1].price;
  const previous = priceData[priceData.length - 2]?.price || current;
  const change = (((current - previous) / previous) * 100).toFixed(2);

  return {
    current,
    previous,
    change: parseFloat(change),
  };
};

/**
 * Format the chart data for Recharts
 * @param {Object} mandiData - Mandi price data object
 * @returns {Array} - Formatted data for Recharts
 */
export const formatMandiChartData = (mandiData) => {
  if (!mandiData || Object.keys(mandiData).length === 0) return [];

  const firstCropData = Object.values(mandiData)[0];

  return firstCropData.map((entry, index) => {
    const dataPoint = { date: entry.date };

    Object.keys(mandiData).forEach((crop) => {
      dataPoint[crop] = mandiData[crop][index].price;
    });

    return dataPoint;
  });
};

/**
 * Calculate min and max prices for better chart scaling
 * @param {Array} priceData - Array of price data points
 * @returns {Object} - Min and max values with 10% padding
 */
export const getPriceRange = (priceData) => {
  if (!priceData || priceData.length === 0) {
    return { min: 0, max: 100 };
  }

  const prices = priceData.map((d) => d.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const padding = (max - min) * 0.1;

  return {
    min: Math.floor((min - padding) / 10) * 10,
    max: Math.ceil((max + padding) / 10) * 10,
  };
};
