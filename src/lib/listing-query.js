const KEYS = [
  "search",
  "category",
  "condition",
  "minPrice",
  "maxPrice",
  "location",
  "sort",
  "page",
];

// Repeated URL parameters arrive as arrays; only the first value is used.
export function readListingParams(searchParams) {
  const params = {};
  for (const key of KEYS) {
    const value = [searchParams[key]].flat()[0]?.trim();
    if (value) params[key] = value;
  }
  return params;
}

export function toQueryString(params) {
  const entries = Object.entries(params).filter(([, value]) => value);
  const query = new URLSearchParams(entries).toString();
  return query ? `?${query}` : "";
}

export function getListingsHref(params) {
  return `/listings${toQueryString(params)}`;
}
