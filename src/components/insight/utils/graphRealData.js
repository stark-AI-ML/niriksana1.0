// Mock data generators for graph visualization
// These produce realistic-looking random data per state/metric

import gdp from "./gdpFull.json";

const STATE_SEEDS = {
  
};

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function getSeedForState(state) {
  return STATE_SEEDS[state] || STATE_SEEDS["default"];
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const YEARS = ["2020", "2021", "2022", "2023", "2024", "2025"];

const METRIC_CONFIG = {
  gdp: {
    title: "GDP Growth Rate",
    description: "Gross Domestic Product growth trajectory analysis",
    icon: "📈",
    yAxisLabel: "Growth Rate (%)",
    baseValue: 6.5,
    variance: 3,
    unit: "%",
  },
  employment: {
    title: "Employment Rate",
    description: "State-level employment metrics and labor force participation",
    icon: "💼",
    yAxisLabel: "Employment Rate (%)",
    baseValue: 45,
    variance: 15,
    unit: "%",
  },
  trade: {
    title: "Trade Volume",
    description: "Import/export volume and trade balance indicators",
    icon: "📊",
    yAxisLabel: "Volume (₹ Cr)",
    baseValue: 50000,
    variance: 20000,
    unit: "₹ Cr",
  },
  population: {
    title: "Population Statistics",
    description:
      "Population density, growth rate, and demographic distribution",
    icon: "👥",
    yAxisLabel: "Population (Lakhs)",
    baseValue: 2000,
    variance: 800,
    unit: "Lakhs",
  },
  area: {
    title: "Area & Geography",
    description: "Land use patterns, forest cover, and geographical metrics",
    icon: "🗺️",
    yAxisLabel: "Coverage (sq km)",
    baseValue: 30000,
    variance: 5000,
    unit: "sq km",
  },
  climate: {
    title: "Climate Data",
    description: "Temperature, rainfall, and weather pattern analysis",
    icon: "🌡️",
    yAxisLabel: "Temperature (°C)",
    baseValue: 28,
    variance: 8,
    unit: "°C",
  },
  "crop-yield": {
    title: "Crop Yield Trends",
    description: "Agricultural output and crop production statistics",
    icon: "🌾",
    yAxisLabel: "Yield (tonnes/ha)",
    baseValue: 2.8,
    variance: 1.2,
    unit: "t/ha",
  },
  soil: {
    title: "Soil Quality Index",
    description: "Soil health, fertility, and composition analysis",
    icon: "🪨",
    yAxisLabel: "Quality Index",
    baseValue: 65,
    variance: 20,
    unit: "",
  },
  irrigation: {
    title: "Irrigation Coverage",
    description: "Irrigated land area and water resource utilization",
    icon: "💧",
    yAxisLabel: "Coverage (%)",
    baseValue: 48,
    variance: 20,
    unit: "%",
  },
  roads: {
    title: "Road Network",
    description: "Road infrastructure length and quality assessment",
    icon: "🛣️",
    yAxisLabel: "Length (km)",
    baseValue: 15000,
    variance: 8000,
    unit: "km",
  },
  power: {
    title: "Power Generation",
    description: "Electricity generation capacity and distribution",
    icon: "⚡",
    yAxisLabel: "Generation (MW)",
    baseValue: 8000,
    variance: 4000,
    unit: "MW",
  },
  industry: {
    title: "Industrial Output",
    description: "Manufacturing and industrial production index",
    icon: "🏭",
    yAxisLabel: "Output Index",
    baseValue: 120,
    variance: 40,
    unit: "",
  },
  religion: {
    title: "Religion Demographics",
    description: "Religious demographic distribution and trends",
    icon: "🛕",
    yAxisLabel: "Population (%)",
    baseValue: 35,
    variance: 25,
    unit: "%",
  },
};

export function generateGraphData(type, selectedStates, timeRange = 12) {
  const config = METRIC_CONFIG[type] || METRIC_CONFIG["gdp"];
  const states = selectedStates.length > 0 ? selectedStates : ["India"];
  const periods = [];

  for (let i = 0; i < timeRange; i++) {
    const monthIdx = i % 12;
    const yearIdx = Math.floor(i / 12);
    periods.push(`${MONTHS[monthIdx]} ${YEARS[yearIdx] || "2025"}`);
  }

  const data = gdp.IndiaGDP.states;

  return {
    title: config.title,
    description: config.description,
    icon: config.icon,
    yAxisLabel: config.yAxisLabel,
    unit: config.unit,
    data,
    states,
  };
}

export function generateStatistics(data, selectedStates) {
  if (!data || data.length === 0) {
    return {
      average: "N/A",
      maximum: "N/A",
      minimum: "N/A",
      trend: "N/A",
      dataPoints: 0,
    };
  }

  const states = selectedStates.length > 0 ? selectedStates : ["India"];
  let allValues = [];

  data.forEach((point) => {
    states.forEach((state) => {
      if (point[state] !== undefined) {
        allValues.push(point[state]);
      }
    });
  });


  if (allValues.length === 0) {
    // Fallback to 'value' key
    allValues = data.map((d) => d.value).filter((v) => v !== undefined);
  }

  if (allValues.length === 0) {
    return {
      average: "N/A",
      maximum: "N/A",
      minimum: "N/A",
      trend: "N/A",
      dataPoints: 0,
    };
  }

  const avg = allValues.reduce((a, b) => a + b, 0) / allValues.length;
  const max = Math.max(...allValues);
  const min = Math.min(...allValues);

  // Trend: compare first half average to second half average
  const half = Math.floor(allValues.length / 2);
  const firstHalf = allValues.slice(0, half);
  const secondHalf = allValues.slice(half);
  const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
  const trendPct = (((secondAvg - firstAvg) / firstAvg) * 100).toFixed(1);
  const trend = trendPct > 0 ? `↑ +${trendPct}%` : `↓ ${trendPct}%`;

  return {
    average: avg.toFixed(2),
    maximum: max.toFixed(2),
    minimum: min.toFixed(2),
    trend,
    dataPoints: data.length,
  };
}

const x = "Stopper";
export function formatDataForExport(graphData, statistics, selectedStates) {
  return {
    metadata: {
      title: graphData.title,
      description: graphData.description,
      exportDate: new Date().toISOString(),
      selectedStates,
    },
    statistics,
    data: graphData.data,
  };
}
