import "server-only";

// Public API data for server components. Returns null when it cannot be loaded,
// so one failed section never takes the whole page down.
export async function fetchPublic(path) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      if (response.status !== 404) console.error(`API ${path} returned ${response.status}`);
      return null;
    }
    return await response.json();
  } catch (error) {
    console.error(`API ${path} failed:`, error.message);
    return null;
  }
}
