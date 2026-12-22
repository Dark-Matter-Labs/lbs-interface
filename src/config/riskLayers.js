/**
 * Map styling per hazard, indexed by hazard id. `criticalThreshold` is the
 * score above which a cell counts as critical.
 */
export const RISK_LAYERS = [
  {
    property: "AVERAGE_RISK",
    criticalThreshold: 48.8,
    stops: [
      [16, "#1baa86"],
      [23.4, "#2aa893"],
      [30.7, "#39a5a1"],
      [38.1, "#48a4ae"],
      [45.4, "#699ecb"],
      [52.7, "#679fc9"],
      [60.1, "#769bd7"],
      [67.4, "#8599e4"],
      [74.8, "#9496f2"],
      [82.1, "#a294ff"],
    ],
  },
  {
    property: "A_risk_score",
    criticalThreshold: 38.3,
    stops: [
      [15.9, "#0d0887"],
      [20.1, "#5302a4"],
      [22.8, "#8b0aa5"],
      [25.6, "#b9328a"],
      [28.6, "#db5c69"],
      [31.8, "#f48849"],
      [36.5, "#febb2b"],
      [100, "#f2f921"],
    ],
  },
  {
    property: "B_risk_score",
    criticalThreshold: 55.1,
    stops: [
      [13, "#fff5f0"],
      [25, "#fedccd"],
      [38, "#fcb398"],
      [50, "#fc8766"],
      [63, "#f6573e"],
      [75, "#dd2b25"],
      [88, "#b31217"],
      [100, "#67000e"],
    ],
  },
  {
    property: "C_risk_score",
    criticalThreshold: 61.7,
    stops: [
      [38, "#feebe2"],
      [41.4, "#fccccb"],
      [44.7, "#faa9b7"],
      [48.9, "#f87ea8"],
      [53.7, "#e9529b"],
      [60, "#cc268c"],
      [75, "#a51082"],
      [100, "#7a0178"],
    ],
  },
  {
    property: "D_risk_score",
    criticalThreshold: 42.3,
    stops: [
      [1, "#f7fbff"],
      [10, "#dce9f6"],
      [22.1, "#bed8ec"],
      [36.6, "#8fc2de"],
      [47, "#5fa5d1"],
      [55, "#3d8dc3"],
      [75, "#1e6db2"],
      [100, "#08529c"],
    ],
  },
  {
    property: "E_risk_score",
    criticalThreshold: 55.2,
    stops: [
      [15.8, "#bed8ec"],
      [25, "#8fc2de"],
      [31.4, "#5fa5d1"],
      [38.5, "#3d8dc3"],
      [50.1, "#1e6db2"],
      [100, "#08529c"],
    ],
  },
];
