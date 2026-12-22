import { createContext } from "react";
import { DEFAULT_FILTERS } from "../config/filters";

export const FilterContext = createContext({
  filters: DEFAULT_FILTERS,
  setFilter: () => {},
});
