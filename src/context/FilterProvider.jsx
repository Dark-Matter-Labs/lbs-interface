import { useCallback, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { DEFAULT_FILTERS } from "../config/filters";
import { FilterContext } from "./FilterContext";

export const FilterProvider = ({ children }) => {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const setFilter = useCallback(
    (key, option) => setFilters((prev) => ({ ...prev, [key]: option })),
    [],
  );

  const value = useMemo(() => ({ filters, setFilter }), [filters, setFilter]);

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
};

FilterProvider.propTypes = {
  children: PropTypes.node,
};
