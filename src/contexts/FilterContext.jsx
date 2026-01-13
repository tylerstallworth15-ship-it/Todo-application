/* eslint-disable no-unused-vars */
import { createContext, useState, useMemo } from "react";

export const FilterContext = createContext();

export function FilterProvider({ children }) {
  const [filter, setFilter] = useState("all");

  const value = useMemo(
    () => ({
      filter,
      setFilter,
    }),
    [filter]
  );

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
}