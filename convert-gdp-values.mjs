import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the GDP JSON file
const gdpFilePath = path.join(
  __dirname,
  "src/components/insight/utils/gdp.json",
);

console.log("Reading gdp.json...");
const gdpData = JSON.parse(fs.readFileSync(gdpFilePath, "utf8"));

// Convert all gdpInUSD values from million to billion (divide by 1000)
let conversionCount = 0;

gdpData.IndiaGDP.states.forEach((state) => {
  state.yearWiseData.forEach((yearData) => {
    if (yearData.gdpInUSD) {
      yearData.gdpInUSD = parseFloat((yearData.gdpInUSD / 1000).toFixed(2));
      conversionCount++;
    }
  });
});

// Write back to file
fs.writeFileSync(gdpFilePath, JSON.stringify(gdpData, null, 2), "utf8");

console.log(
  `✓ Successfully converted ${conversionCount} GDP values from million to billion dollars`,
);
console.log(`✓ File updated: ${gdpFilePath}`);
