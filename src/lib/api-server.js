import "server-only";

async function request(path) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`API ${path} returned ${response.status}`);
  return response.json();
}

// For page sections: a failure is logged and returned as null, so one broken
// section never takes the whole page down.
export async function fetchPublic(path) {
  try {
    return await request(path);
  } catch (error) {
    console.error(error.message);
    return null;
  }
}

// For a page's main content: null means "not found", other failures throw so
// that an outage is never shown as a missing page.
export function fetchPublicOrThrow(path) {
  return request(path);
}
