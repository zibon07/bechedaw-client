// Allows only paths on this site, so a crafted link cannot send people elsewhere.
export function getSafeRedirect(value, fallback = "/") {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  const base = "http://internal";
  try {
    const url = new URL(value, base);
    return url.origin === base ? url.pathname + url.search : fallback;
  } catch {
    return fallback;
  }
}
