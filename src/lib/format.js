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

const relativeFormat = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const TIME_UNITS = [
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];

// "5 minutes ago", or the date once it is more than a week old.
export function formatTimeAgo(value) {
  const seconds = (Date.now() - new Date(value).getTime()) / 1000;
  if (seconds >= 7 * 86400) return formatDate(value);
  const [unit, size] = TIME_UNITS.find(([, length]) => seconds >= length) ?? [];
  return unit ? relativeFormat.format(-Math.floor(seconds / size), unit) : "Just now";
}

export function formatDateTime(value) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka",
  });
}
