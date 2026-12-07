type ColorMap = {
  [key: string]: string;
};

export const setColor = (scope: string, event: string, filtered?: string) => {
  const defaultColorMap: ColorMap = {
    // Colors for the events in the scopes "L", "R" and "N" aligned with dashboard palette
    "R-views": "#bc604d",
    "R-downloads": "#d4816f",
    "R-outlinks": "#e6a697",
    "R-conversions": "#d59a2a",

    "N-views": "#207a64",
    "N-downloads": "#4ea08b",
    "N-outlinks": "#88c4b3",
    "N-conversions": "#d59a2a",

    "L-views": "#173c5c",
    "L-downloads": "#2f6f9f",
    "L-outlinks": "#6296b8",
    "L-conversions": "#d59a2a",

    // Colors for all the sum of all the events in the scopes "L", "R" and "N"
    "L-ALL": "#173c5c",
    "R-ALL": "#bc604d",
    "N-ALL": "#207a64",
  };

  const filteredColorMap: ColorMap = {
    // Colors for the events in the scopes "L", "R" and "N" with opacity filter
    "R-views": "#e0a599",
    "R-downloads": "#ecc2b9",
    "R-outlinks": "#f5dcd7",
    "R-conversions": "#f3dc9f",

    "N-views": "#207a64",
    "N-downloads": "#4ea08b",
    "N-outlinks": "#88c4b3",
    "N-conversions": "#f3dc9f",

    "L-views": "#6296b8",
    "L-downloads": "#93bcd6",
    "L-outlinks": "#bcd8e8",
    "L-conversions": "#f3dc9f",

    // Colors for the events in the "ALL" scope
    "ALL-views": "#8a98a5",
    "ALL-downloads": "#b0bbc4",
    "ALL-outlinks": "#cfd7dd",
    "ALL-conversions": "#f3dc9f",

    // Colors for the scope labels
    "L-L": "#173c5c",
    "R-R": "#bc604d",
    "N-N": "#207a64",
  };

  const colorMap = filtered ? filteredColorMap : defaultColorMap;
  const key = `${scope}-${event}`;
  return colorMap[key] || "#8a98a5";
};
