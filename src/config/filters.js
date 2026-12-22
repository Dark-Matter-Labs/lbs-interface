const RANGE_OPTIONS = ["none", "low", "high"];
const BINARY_OPTIONS = ["deactivated", "activated"];

/**
 * Demographic filters. The first option is the default and applies no
 * condition; `conditions` maps every other option to `[operator, value]`.
 * Options are also the keys of their labels under `filter.*` in the locales.
 */
export const DEMOGRAPHIC_FILTERS = [
  {
    key: "population",
    label: "dem_filter_population",
    property: "population_est",
    options: RANGE_OPTIONS,
    conditions: { low: ["<", 12], high: [">", 205] },
  },
  {
    key: "poverty",
    label: "dem_filter_poverty",
    property: "poverty_index",
    options: RANGE_OPTIONS,
    conditions: { low: ["<=", 0], high: [">", 0] },
  },
  {
    key: "trees",
    label: "dem_filter_trees",
    property: "total_tree",
    options: RANGE_OPTIONS,
    conditions: { low: ["<", 20], high: [">", 100] },
  },
  {
    key: "critical",
    label: "dem_filter_critical",
    property: "critical_infrastructure",
    options: RANGE_OPTIONS,
    conditions: { low: ["<=", 1], high: [">", 0] },
  },
  {
    key: "old",
    label: "dem_filter_old",
    property: "elderly",
    options: BINARY_OPTIONS,
    conditions: { activated: [">", 18] },
  },
  {
    key: "young",
    label: "dem_filter_young",
    property: "young_pop",
    options: BINARY_OPTIONS,
    conditions: { activated: [">", 18] },
  },
];

export const DEFAULT_FILTERS = Object.fromEntries(
  DEMOGRAPHIC_FILTERS.map(({ key, options }) => [key, options[0]]),
);
