import GDP from "./delGDP.js";

function updateGDPtoBillion(data) {
  return {
    ...data,
    states: data.states.map((state) => ({
      ...state,
      yearWiseData: state.yearWiseData.map((entry) => ({
        ...entry,
        // Convert crore USD → billion USD
        gdpInUSD: +(entry.gdpInUSD / 100).toFixed(2),
      })),
    })),
  };
}

// Example usage:
import indiaGDP from "./gdpFull.json";

const updatedGDP = updateGDPtoBillion(GDP);

console.log(updatedGDP.states[0].yearWiseData[0]);
// { year: "2011-12", gdpInINR: 4000, gdpInUSD: 0.86, growthRate: 0.0 }
