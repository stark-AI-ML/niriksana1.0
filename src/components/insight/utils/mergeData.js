// const configMap = {
//   "Andhra Pradesh": "AP",
//   "Arunachal Pradesh": "AR",
//   Assam: "AS",
//   Bihar: "BR",
//   Chhattisgarh: "CG",
//   Goa: "GA",
//   Gujarat: "GJ",
//   Haryana: "HR",
//   "Himachal Pradesh": "HP",
//   "Jammu & Kashmir": "JK",
//   Jharkhand: "JH",
//   Karnataka: "KA",
//   Kerala: "KL",
//   "Madhya Pradesh": "MP",
//   Maharashtra: "MH",
//   Manipur: "MN",
//   Meghalaya: "ML",
//   Mizoram: "MZ",
//   Nagaland: "NL",
//   Odisha: "OR",
//   Punjab: "PB",
//   Rajasthan: "RJ",
//   Sikkim: "SK",
//   "Tamil Nadu": "TN",
//   Telangana: "TG",
//   Tripura: "TR",
//   Uttarakhand: "UK",
//   "Uttar Pradesh": "UP",
//   "West Bengal": "WB",
//   "Andaman & Nicobar Islands": "AN",
//   Chandigarh: "CH",
//   "Dadra & Nagar Haveli and Daman & Diu": "DN",
//   Delhi: "DL",
//   Ladakh: "LA",
//   Lakshadweep: "LD",
//   Puducherry: "PY",
// };

// const data = [
//   {
//     stateName: "Andhra Pradesh",
//     yearWiseData: [
//       { year: "2011-12", gdpInINR: 379400, gdpInUSD: 8124.2, growthRate: 0.0 },
//       { year: "2012-13", gdpInINR: 411400, gdpInUSD: 7689.7, growthRate: 8.4 },
//       { year: "2013-14", gdpInINR: 464300, gdpInUSD: 7923.2, growthRate: 12.9 },
//       { year: "2014-15", gdpInINR: 525000, gdpInUSD: 8606.6, growthRate: 13.1 },
//       { year: "2015-16", gdpInINR: 604200, gdpInUSD: 9411.2, growthRate: 15.1 },
//       {
//         year: "2016-17",
//         gdpInINR: 684400,
//         gdpInUSD: 10184.5,
//         growthRate: 13.3,
//       },
//       {
//         year: "2017-18",
//         gdpInINR: 786100,
//         gdpInUSD: 12187.6,
//         growthRate: 14.9,
//       },
//       {
//         year: "2018-19",
//         gdpInINR: 873700,
//         gdpInUSD: 12773.4,
//         growthRate: 11.1,
//       },
//       { year: "2019-20", gdpInINR: 925800, gdpInUSD: 13150.6, growthRate: 6.0 },
//       { year: "2020-21", gdpInINR: 978600, gdpInUSD: 13206.5, growthRate: 5.7 },
//       {
//         year: "2021-22",
//         gdpInINR: 1148500,
//         gdpInUSD: 15541.3,
//         growthRate: 17.4,
//       },
//       {
//         year: "2022-23",
//         gdpInINR: 1303500,
//         gdpInUSD: 16334.6,
//         growthRate: 13.5,
//       },
//       {
//         year: "2023-24",
//         gdpInINR: 1449500,
//         gdpInUSD: 17463.9,
//         growthRate: 11.2,
//       },
//       {
//         year: "2024-25",
//         gdpInINR: 1641000,
//         gdpInUSD: 19771.1,
//         growthRate: 13.2,
//       },
//       {
//         year: "2025-26",
//         gdpInINR: 1830000,
//         gdpInUSD: 22048.2,
//         growthRate: 11.5,
//       },
//       {
//         year: "2026-27",
//         gdpInINR: 1975100,
//         gdpInUSD: 23796.4,
//         growthRate: 7.9,
//       },
//     ],
//   },
//   {
//     stateName: "Arunachal Pradesh",
//     yearWiseData: [
//       { year: "2011-12", gdpInINR: 11100, gdpInUSD: 237.7, growthRate: 0.0 },
//       { year: "2012-13", gdpInINR: 12500, gdpInUSD: 233.6, growthRate: 12.6 },
//       { year: "2013-14", gdpInINR: 14600, gdpInUSD: 249.1, growthRate: 16.8 },
//       { year: "2014-15", gdpInINR: 18000, gdpInUSD: 295.1, growthRate: 23.3 },
//       { year: "2015-16", gdpInINR: 18500, gdpInUSD: 288.2, growthRate: 2.8 },
//       { year: "2016-17", gdpInINR: 19900, gdpInUSD: 296.1, growthRate: 7.6 },
//       { year: "2017-18", gdpInINR: 22500, gdpInUSD: 348.8, growthRate: 13.1 },
//       { year: "2018-19", gdpInINR: 25300, gdpInUSD: 369.9, growthRate: 12.4 },
//       { year: "2019-20", gdpInINR: 30000, gdpInUSD: 426.1, growthRate: 18.6 },
//       { year: "2020-21", gdpInINR: 30500, gdpInUSD: 411.6, growthRate: 1.7 },
//       { year: "2021-22", gdpInINR: 32700, gdpInUSD: 442.5, growthRate: 7.2 },
//       { year: "2022-23", gdpInINR: 35100, gdpInUSD: 439.8, growthRate: 7.3 },
//       { year: "2023-24", gdpInINR: 37900, gdpInUSD: 456.6, growthRate: 8.0 },
//       { year: "2024-25", gdpInINR: 47800, gdpInUSD: 575.9, growthRate: 26.1 },
//       { year: "2025-26", gdpInINR: 47800, gdpInUSD: 575.9, growthRate: 0.0 },
//     ],
//   },
//   {
//     stateName: "Assam",
//     yearWiseData: [
//       { year: "2011-12", gdpInINR: 143200, gdpInUSD: 3066.4, growthRate: 0.0 },
//       { year: "2012-13", gdpInINR: 156900, gdpInUSD: 2932.7, growthRate: 9.6 },
//       { year: "2013-14", gdpInINR: 177700, gdpInUSD: 3032.4, growthRate: 13.3 },
//       { year: "2014-15", gdpInINR: 195700, gdpInUSD: 3208.2, growthRate: 10.1 },
//       { year: "2015-16", gdpInINR: 228000, gdpInUSD: 3551.4, growthRate: 16.5 },
//       { year: "2016-17", gdpInINR: 254400, gdpInUSD: 3785.7, growthRate: 11.6 },
//       { year: "2017-18", gdpInINR: 283200, gdpInUSD: 4390.7, growthRate: 11.3 },
//       { year: "2018-19", gdpInINR: 309300, gdpInUSD: 4521.9, growthRate: 9.2 },
//       { year: "2019-20", gdpInINR: 346900, gdpInUSD: 4927.6, growthRate: 12.2 },
//       { year: "2020-21", gdpInINR: 339800, gdpInUSD: 4585.7, growthRate: -2.0 },
//       { year: "2021-22", gdpInINR: 410700, gdpInUSD: 5557.5, growthRate: 20.9 },
//       { year: "2022-23", gdpInINR: 478800, gdpInUSD: 6000.0, growthRate: 16.6 },
//       { year: "2023-24", gdpInINR: 570200, gdpInUSD: 6869.9, growthRate: 19.1 },
//       { year: "2024-25", gdpInINR: 643100, gdpInUSD: 7748.2, growthRate: 12.8 },
//       { year: "2025-26", gdpInINR: 741600, gdpInUSD: 8934.9, growthRate: 15.3 },
//     ],
//   },
// ];

function mergeForRechart(container) {
  const stateNames = [];

  for (let i = 0; i < container.length; i++) {
    stateNames.push(container[i].stateName);
  }

  const mergedData = [];

  let dataLength = Math.min(
    ...container.map((state) => state.yearWiseData.length),
  );

  const val = container[0].yearWiseData[0].year;

  console.log("looging val", val);
  // const year = data[0];

  for (let i = 0; i < dataLength; i++) {
    const obj = {};

    for (let j = 0; j < container.length; j++) {
      obj.year = container[j].yearWiseData[i].year;
      obj[stateNames[j]] = container[j].yearWiseData[i].gdpInUSD;
      obj[`${stateNames[j]}_growthRate`] =
        container[j].yearWiseData[i].growthRate;
    }
    mergedData.push(obj);
  }

  return mergedData;
}
// const mergedData = mergeForRechart(data);

// for (let i = 0; i < mergedData.length; i++) {
//   console.log(mergedData[i]);
// }

export default mergeForRechart;
