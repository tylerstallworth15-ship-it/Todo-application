import { createContext, useContext, useState, useMemo } from "react";

const FilterContext = createContext(null);

export const FilterProvider = ({ children }) => {
  const [filter, setFilter] = useState("all");

  const value = useMemo(() => ({ filter, setFilter }), [filter]);

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
};

export const useFilter = () => useContext(FilterContext);