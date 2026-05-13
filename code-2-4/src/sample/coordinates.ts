// src/sample/nodeCoordinates.ts

export type Pct = `${number}%`;
export type NodeCoord = { top: Pct; left: Pct };

export const NODE_COORDS: Record<string, NodeCoord> = {
  "CLASS 01": { top: "51.52%", left: "3.91%" },
  "CLASS 02": { top: "45.59%", left: "4.04%" },
  "CLASS 03": { top: "39.62%", left: "5.73%" },
  "CLASS 04": { top: "31.71%", left: "4.04%" },
  "CLASS 05": { top: "26.34%", left: "4.69%" },
  "CLASS 06": { top: "19.55%", left: "4.04%" },
  "CLASS 07": { top: "2.13%", left: "16.28%" },
  "CLASS 08": { top: "2.43%", left: "28.78%" },
  "CLASS 09": { top: "1.72%", left: "42.06%" },
  "CLASS 10": { top: "1.62%", left: "55.73%" },
  "CLASS 11": { top: "2.03%", left: "67.06%" },
  "HOD CABIN": { top: "18.85%", left: "73.96%" },
  "LAB 01": { top: "13.17%", left: "74.09%" },
  "LAB 02": { top: "12.87%", left: "49.09%" },
  "LAB 03": { top: "13.27%", left: "34.90%" },
  "LAB 04": { top: "12.56%", left: "21.22%" },
  "LIFT 01": { top: "82.07%", left: "88.15%" },
  "LIFT 02": { top: "78.42%", left: "87.89%" },
  "LIFT 03": { top: "42.15%", left: "78.26%" },
  "LIFT 04": { top: "45.39%", left: "78.65%" },
  "MBA BLOCK": { top: "82.88%", left: "48.44%" },
  "MBA WASHROOM": { top: "62.72%", left: "76.04%" },
  "STAFFROOM 01": { top: "52.58%", left: "74.74%" },
  "STAFFROOM 02": { top: "24.11%", left: "73.96%" },
  "WASH ROOM": { top: "37.79%", left: "74.35%" },
};
