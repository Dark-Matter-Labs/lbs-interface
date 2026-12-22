import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULT_FILTERS } from "../src/config/filters.js";
import { RISK_LAYERS } from "../src/config/riskLayers.js";
import { formatValue } from "../src/lib/formatValue.js";
import { buildRiskFilter } from "../src/lib/riskFilter.js";

const value = (property) => ["to-number", ["get", property]];

test("defaults only require a positive risk score", () => {
  assert.deepEqual(
    buildRiskFilter({
      risk: RISK_LAYERS[0],
      onlyCritical: false,
      filters: DEFAULT_FILTERS,
    }),
    ["all", [">", value("AVERAGE_RISK"), 0]],
  );
});

test("critical and demographic conditions are combined", () => {
  assert.deepEqual(
    buildRiskFilter({
      risk: RISK_LAYERS[4],
      onlyCritical: true,
      filters: {
        ...DEFAULT_FILTERS,
        population: "low",
        poverty: "high",
        old: "activated",
      },
    }),
    [
      "all",
      [">", value("D_risk_score"), 42.3],
      ["<", value("population_est"), 12],
      [">", value("poverty_index"), 0],
      [">", value("elderly"), 18],
    ],
  );
});

test("formatValue rounds, transforms and appends the suffix", () => {
  const grid = { impervious: 62419.734, tree_state: 0 };
  assert.equal(formatValue(grid, { field: "tree_state" }), "0");
  assert.equal(
    formatValue(grid, {
      field: "impervious",
      transform: (area) => area / 625,
      digits: 2,
      suffix: "%",
    }),
    "99.87%",
  );
});

test("formatValue shows a dash for missing values", () => {
  assert.equal(formatValue({}, { field: "pm10_mean", digits: 2 }), "–");
  assert.equal(
    formatValue({ pm10_mean: null }, { field: "pm10_mean", digits: 2 }),
    "–",
  );
});
