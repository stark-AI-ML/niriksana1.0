import statesGdp from "./delGDP.js"; 
import mergeForRechart from "./mergeData";

import {
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Line,
  Area,
} from "recharts";

const colors = ["#ff7300", "#0088fe", "#00c49f", "#ffbb28", "#ff8042"];

export default function ReligionComposedChart() {

   const stateData = []; 
  for(let i =0 ; i < 12; i++){
     stateData.push(statesGdp.IndiaGDP.states[i]); 
  }
  
  const mergedData = mergeForRechart(stateData);

  return (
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
  );
}

