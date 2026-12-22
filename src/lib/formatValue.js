const MISSING = "–";

/**
 * Formats a property of a grid cell for display. Without `digits` the value is
 * shown as it is; missing values are shown as a dash.
 */
export function formatValue(
  grid,
  { field, digits, transform = (value) => value, suffix = "" },
) {
  const value = grid[field];
  if (value === undefined || value === null) return MISSING;

  const result = transform(value);
  return `${digits === undefined ? result : Number(result).toFixed(digits)}${suffix}`;
}
