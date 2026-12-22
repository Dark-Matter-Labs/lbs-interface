import { DEMOGRAPHIC_FILTERS } from "../config/filters.js";

const compare = (operator, property, value) => [
  operator,
  ["to-number", ["get", property]],
  value,
];

/**
 * Builds the Mapbox filter for the risk layer. The risk score and demographic
 * conditions share one expression because `setFilter` replaces the old filter.
 */
export function buildRiskFilter({ risk, onlyCritical, filters }) {
  const demographic = DEMOGRAPHIC_FILTERS.flatMap(
    ({ key, property, conditions }) => {
      const condition = conditions[filters[key]];
      return condition ? [compare(condition[0], property, condition[1])] : [];
    },
  );

  return [
    "all",
    compare(">", risk.property, onlyCritical ? risk.criticalThreshold : 0),
    ...demographic,
  ];
}
