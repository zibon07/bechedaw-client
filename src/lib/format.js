const numberFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export function formatPrice(amount) {
  return `৳${numberFormat.format(amount ?? 0)}`;
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
}
