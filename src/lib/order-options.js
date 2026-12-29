export const ORDER_STATUS_OPTIONS = [
  ["pending", "Pending"],
  ["confirmed", "Confirmed"],
  ["shipped", "Shipped"],
  ["delivered", "Delivered"],
  ["cancelled", "Cancelled"],
  ["refunded", "Refunded"],
];

// Short enough to read out, and the full ID still works in the admin search.
export function getOrderNumber(id) {
  return `#${id.slice(-8).toUpperCase()}`;
}
