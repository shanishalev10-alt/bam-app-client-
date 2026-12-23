import React, { useState } from "react";
import { FilterOptions } from "../models/types";

const RequestFilterContext = React.createContext<{
  filters: FilterOptions;
  setFilters: (newFilters: FilterOptions) => void;
}>({
  filters: { status: "פתוח", sortBy: "desc" },
  setFilters: (newFilters) => {}
});

export const RequestFilterContextProvider = () => {
  const [filters, setFilters] = useState<FilterOptions>({ sortBy: "desc", status: "פתוח" });

  return <RequestFilterContext.Provider value={{filters, setFilters}}></RequestFilterContext.Provider>;
};

export default RequestFilterContext