import React, { memo, useMemo } from 'react';
import './InsightsTopBar.css';
import PriceChart from './components/PriceChart';
import {
  generateMandiPriceData,
  generatePetrolPriceData,
  formatMandiChartData,
  getCurrentPriceInfo,
} from './utils/priceDataUtils';

const InsightsTopBar = memo(() => {
  // Generate price data (6 months of historical data)
  const mandiPriceData = useMemo(() => generateMandiPriceData(6), []);
  const petrolPriceData = useMemo(() => generatePetrolPriceData(6), []);

  // Format data for charts
  const mandiChartData = useMemo(() => formatMandiChartData(mandiPriceData), [mandiPriceData]);
  const petrolChartData = useMemo(() => petrolPriceData.map(d => ({
    date: d.date,
    petrol: d.price
  })), [petrolPriceData]);

  // Get current price info
  const mandiCurrentInfo = useMemo(() => {
    const info = {};
    Object.keys(mandiPriceData).forEach(crop => {
      info[crop] = getCurrentPriceInfo(mandiPriceData[crop]);
    });
    return info;
  }, [mandiPriceData]);

  const petrolCurrentInfo = useMemo(() => getCurrentPriceInfo(petrolPriceData), [petrolPriceData]);

  return (
    <div className="insights-top-bar glass-panel corner-brackets">
      {/* Info Grid - Mandi & Petrol */}
      <div className="top-bar-info-grid">
        <div className="top-bar-section mandi-prices">
          <h3 className="section-title">MANDI PRICES (LAST 6 MONTHS)</h3>
          <div className="price-info-row">
            {Object.keys(mandiCurrentInfo).map(crop => (
              <div key={crop} className="crop-info-card">
                <div className="crop-name">{crop}</div>
                <div className="crop-value">₹{mandiCurrentInfo[crop].current.toFixed(0)}/qt</div>
                <div className={`crop-change ${mandiCurrentInfo[crop].change >= 0 ? 'up' : 'down'}`}>
                  {mandiCurrentInfo[crop].change >= 0 ? '+' : ''}{mandiCurrentInfo[crop].change.toFixed(2)}%
                </div>
              </div>
            ))}
          </div>
          <PriceChart
            data={mandiChartData}
            title="Crop Price Trends"
            lines={['Wheat', 'Rice', 'Corn']}
            height={220}
            colors={{
              Wheat: '#00f3ff',
              Rice: '#00ff88',
              Corn: '#ffa500',
            }}
          />
        </div>

        <div className="top-bar-section petrol-info">
          <h3 className="section-title">PETROL PRICES (LAST 6 MONTHS)</h3>
          <div className="price-info-card-full">
            <div className="petrol-value">₹{petrolCurrentInfo.current.toFixed(2)}/L</div>
            <div className={`petrol-change-full ${petrolCurrentInfo.change >= 0 ? 'up' : 'down'}`}>
              {petrolCurrentInfo.change >= 0 ? '+' : ''}{petrolCurrentInfo.change.toFixed(2)}%
            </div>
          </div>
          <PriceChart
            data={petrolChartData}
            title="Petrol Price Trend"
            lines={['petrol']}
            height={220}
            colors={{
              petrol: '#ff6b9d',
            }}
          />
        </div>
      </div>
    </div>
  );
});

InsightsTopBar.displayName = 'InsightsTopBar';

export default InsightsTopBar;
