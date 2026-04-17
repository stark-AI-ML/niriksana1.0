import { useState } from "react";
import statesGdp from "./delGDP.js"; 

import mergeForRechart from "./mergeData";

import {
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  Line,
  Area,
} from "recharts";

const colors = ["#ff7300", "#0088fe", "#00c49f", "#ffbb28", "#ff8042"];

export default function ReligionComposedChart() {
  const [selectedStates, setSelectedStates] = useState([4, 3, 5]);

  const stateData = selectedStates.map(idx => statesGdp.IndiaGDP.states[idx]);
  const mergedData = mergeForRechart(stateData);
  
  const allStates = statesGdp.IndiaGDP.states;

  const handleStateToggle = (index) => {
    setSelectedStates(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ marginBottom: "20px" }}>
        <h3>Select States:</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {allStates.map((state, idx) => (
            <label key={idx} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <input
                type="checkbox"
                checked={selectedStates.includes(idx)}
                onChange={() => handleStateToggle(idx)}
              />
              {state.stateName}
            </label>
          ))}
        </div>
      </div>

      <ComposedChart width={800} height={400} data={mergedData}>
        <CartesianGrid stroke="#f5f5f5" />
        <XAxis dataKey="year" />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip />
        <Legend />

        {stateData.map((state, idx) => (
          <Line
            key={`line-${idx}`}
            yAxisId="left"
            type="monotone"
            dataKey={state.stateName}
            stroke={colors[idx % colors.length]}
          />
        ))}
        
        {stateData.map((state, idx) => (
          <Area
            key={`area-${idx}`}
            yAxisId="right"
            type="monotone"
            dataKey={`${state.stateName}_growthRate`}
            stroke={colors[idx % colors.length]}
            fill={colors[idx % colors.length]}
            fillOpacity={0.3}
          />
        ))}
      </ComposedChart>
    </div>
  );
}

