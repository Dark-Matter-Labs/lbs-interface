import heatCard from "../assets/heat_card.png";
import hitzeCard from "../assets/hitze_card.png";
import luftCard from "../assets/luft_card.png";
import uberCard from "../assets/uberCard.png";
import uberBuiltCard from "../assets/uber2.png";
import heatEn from "../assets/HeatEn.png";
import droughtEn from "../assets/DroughtEn.png";
import airEn from "../assets/AirEn.png";
import floodBiEn from "../assets/FloodBIEn.png";
import floodTnEn from "../assets/FloodTNEn.png";

export const OVERALL = 0;
export const FLOOD_BUILT = 4;
export const FLOOD_TRANSPORT = 5;

/** Tabs of the info panel. The two flood hazards share one tab. */
export const HAZARD_TABS = [
  { label: "AVERAGE_RISK", hazards: [OVERALL] },
  { label: "A_risk_score", hazards: [1] },
  { label: "B_risk_score", hazards: [2] },
  { label: "C_risk_score", hazards: [3] },
  { label: "D_risk_score", hazards: [FLOOD_BUILT, FLOOD_TRANSPORT] },
];

const population = { label: "population", field: "population_est" };
const elderly = { label: "over_64", field: "elderly" };
const children = { label: "under_10", field: "young_pop" };
const totalTrees = { label: "total_trees", field: "total_tree" };
const poverty = { label: "pov_index", field: "poverty_index", digits: 2 };
const schools = { label: "schools", field: "school_kindergarden", digits: 2 };
const greenspaces = { label: "greenspaces", field: "greenspace", digits: 2 };
const surfaceFlood = {
  label: "surface_flood",
  field: "flood_area",
  digits: 2,
};
const slope = { label: "slope", field: "slope_mean", digits: 2 };
const impervious = {
  label: "impervious_percent",
  field: "impervious",
  // m² of a 250 m x 250 m cell, as a percentage
  transform: (area) => area / 625,
  digits: 2,
  suffix: "%",
};

const RISK = { label: "risk", suffix: "HAZARD" };
const EXPOSURE = { label: "exposure", suffix: "EXPOSURE" };
const COPING = { label: "coping", suffix: "COPING" };
const VULNERABILITY = { label: "vulnerability", suffix: "SENSITIVITY" };

/**
 * Content of the hazard panels, keyed by hazard id. All labels are keys under
 * `info_panel.*` in the locales, and an indicator's description defaults to
 * `<label>_describe`. `prefix` selects the hazard's columns in the grid data.
 */
export const HAZARD_PANELS = {
  1: {
    prefix: "A",
    images: { de: heatCard, en: droughtEn },
    legend: "topLegendTrocken",
    gradient: "from-[#F0F921] via-[#D8576C] to-[#0D0887]",
    indicators: [
      {
        label: "number_muni_trees",
        description: "muni_describe",
        field: "tree_municipal",
        category: "asset",
        weight: 1,
      },
      {
        label: "number_state_trees",
        description: "state_trees_describe",
        field: "tree_state",
        category: "asset",
        weight: 1,
      },
      {
        label: "soil_quality",
        field: "soil_quality",
        digits: 2,
        category: "vulnerability",
        weight: 3,
      },
      {
        label: "dem",
        field: "average_dem",
        digits: 2,
        category: "vulnerability",
        weight: 2,
      },
    ],
    summary: [EXPOSURE, VULNERABILITY],
    summaryDigits: 0,
    radar: [COPING, EXPOSURE, VULNERABILITY],
  },
  2: {
    prefix: "B",
    images: { de: hitzeCard, en: heatEn },
    legend: "topLegendHitze",
    gradient: "from-[#67000D] via-[#F85D42] to-[#FFF5F0]",
    indicators: [
      {
        label: "land_temp",
        field: "ls_temperature",
        // Raw satellite value to degrees Celsius
        transform: (raw) => raw * 0.02 - 273.15,
        digits: 2,
        category: "risk",
        weight: 2,
      },
      { ...population, category: "exposure", weight: 6 },
      { ...elderly, category: "vulnerability", weight: 70 },
      { ...children, category: "vulnerability", weight: 15 },
      { ...poverty, category: "vulnerability", weight: 55 },
      { ...impervious, category: "vulnerability", weight: 35 },
      { ...schools, category: "vulnerability", weight: 30 },
      { ...greenspaces, category: "coping", weight: 9 },
      { ...totalTrees, category: "coping", weight: 6 },
    ],
    summary: [RISK, EXPOSURE, COPING, VULNERABILITY],
    summaryDigits: 0,
    radar: [RISK, COPING, EXPOSURE, VULNERABILITY],
  },
  3: {
    prefix: "C",
    images: { de: luftCard, en: airEn },
    legend: "topLegendLuft",
    gradient: "from-[#7A0177] via-[#F879A6] to-[#FFF5F0]",
    indicators: [
      {
        label: "pm10",
        field: "pm10_mean",
        digits: 2,
        category: "risk",
        weight: 6,
      },
      {
        label: "no2",
        field: "no2_mean",
        digits: 2,
        category: "risk",
        weight: 6,
      },
      { ...population, digits: 2, category: "exposure", weight: 4 },
      { ...elderly, category: "vulnerability", weight: 2 },
      { ...children, category: "vulnerability", weight: 18 },
      { ...poverty, category: "vulnerability", weight: 12 },
      { ...schools, category: "vulnerability", weight: 12 },
      { ...totalTrees, category: "coping", weight: 10 },
      { ...greenspaces, category: "coping", weight: 8 },
    ],
    summary: [RISK, EXPOSURE, COPING, VULNERABILITY],
    radar: [RISK, COPING, EXPOSURE, VULNERABILITY],
  },
  [FLOOD_BUILT]: {
    prefix: "D",
    images: { de: uberCard, en: floodBiEn },
    legend: "topLegendUber1",
    gradient: "from-[#045A8D] via-[#6DA3D3] to-[#F1EEF6]",
    indicators: [
      { ...surfaceFlood, category: "risk", weight: 3 },
      {
        label: "industry",
        field: "industrial_commecrcial",
        digits: 2,
        weight: 4,
      },
      {
        label: "critical_infra",
        field: "critical_infrastructure",
        digits: 2,
        category: "exposure",
        weight: 24,
      },
      { ...population, category: "exposure", weight: 10 },
      { ...poverty, category: "vulnerability", weight: 6 },
      { ...impervious, category: "vulnerability", weight: 26 },
      { ...slope, category: "vulnerability", weight: 16 },
      { ...greenspaces, category: "coping", weight: 13 },
    ],
    summary: [RISK, EXPOSURE, COPING, VULNERABILITY],
    summaryDigits: 0,
    radar: [RISK, COPING, EXPOSURE, VULNERABILITY],
  },
  [FLOOD_TRANSPORT]: {
    prefix: "E",
    images: { de: uberBuiltCard, en: floodTnEn },
    legend: "topLegendUber2",
    gradient: "from-[#045A8D] via-[#6DA3D3] to-[#F1EEF6]",
    indicators: [
      { ...surfaceFlood, category: "risk", weight: 5 },
      {
        label: "flood_road",
        field: "Roads_risk_flooding",
        digits: 2,
        category: "risk",
        weight: 10,
      },
      {
        label: "train_network",
        field: "tram_train",
        digits: 2,
        category: "exposure",
        weight: 15,
      },
      {
        label: "street_network",
        field: "street",
        digits: 2,
        category: "exposure",
        weight: 15,
      },
      {
        label: "pedestrian_network",
        field: "pedestrian",
        digits: 2,
        category: "exposure",
        weight: 9,
      },
      {
        label: "bike_network",
        field: "bike",
        digits: 2,
        category: "exposure",
        weight: 6,
      },
      { ...population, category: "vulnerability", weight: 18 },
      { ...poverty, category: "vulnerability", weight: 14 },
      {
        ...slope,
        suffix: " degrees",
        category: "vulnerability",
        weight: 6,
      },
    ],
    summary: [RISK, EXPOSURE, COPING, VULNERABILITY],
    summaryDigits: 0,
    radar: [RISK, COPING, EXPOSURE, VULNERABILITY],
  },
};

/** Rows of the overview tab. */
export const OVERALL_STATS = [
  {
    label: "state_trees",
    description: "info_state_tree_number",
    field: "tree_municipal",
  },
  {
    label: "city_trees",
    description: "info_city_tree_number",
    field: "tree_state",
  },
  {
    label: "critical_infra",
    description: "info_critical",
    field: "critical_infrastructure",
    digits: 2,
  },
  {
    label: "pov_index",
    description: "info_pov",
    field: "poverty_index",
    digits: 2,
  },
];

export const OVERALL_SCORES = [
  { label: "A_risk_score", affects: "trees", field: "A_risk_score" },
  { label: "B_risk_score", affects: "health", field: "B_risk_score" },
  { label: "C_risk_score", affects: "health", field: "C_risk_score" },
  { label: "D_risk_score", affects: "transport", field: "D_risk_score" },
  { label: "D_risk_score", affects: "built", field: "E_risk_score" },
];

export const OVERALL_RADAR = [
  { label: "spider_summary_heat", field: "B_risk_score" },
  { label: "spider_summary_drought", field: "A_risk_score" },
  { label: "spider_summary_flood_transport", field: "D_risk_score" },
  { label: "spider_summary_flood_built", field: "E_risk_score" },
  { label: "spider_summary_air", field: "C_risk_score" },
];
