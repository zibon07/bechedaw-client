import { mutate } from "swr";
import { authClient } from "./auth-client";

const TIMEOUT_MS = 20000;
const EXPIRY_MARGIN_MS = 30000;

let cachedToken = null;

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

function getExpiry(token) {
  const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(atob(payload)).exp * 1000;
}

// Kept in memory only. The login itself lives in an httpOnly cookie.
async function getToken({ refresh = false } = {}) {
  if (!refresh && cachedToken && cachedToken.expiresAt - EXPIRY_MARGIN_MS > Date.now()) {
    return cachedToken.value;
  }
  const { data, error } = await authClient.token();
  if (error || !data?.token) {
    cachedToken = null;
    if (error?.status === 401) throw new ApiError("Please log in to continue", 401);
    throw new ApiError("Could not reach the server. Please try again.", 0);
  }
  cachedToken = { value: data.token, expiresAt: getExpiry(data.token) };
  return data.token;
}

// Call whenever the account changes, so one user never sees another's data.
export function resetApiState() {
  cachedToken = null;
  return mutate(() => true, undefined, { revalidate: false });
}

async function send(path, { method, body, token, timeout }) {
  try {
    return await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body && { "Content-Type": "application/json" }),
      },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(timeout),
    });
  } catch {
    throw new ApiError("Could not reach the server. Please try again.", 0);
  }
}

/**
 * Calls a protected API route as the logged-in user and returns { data, meta, message }.
 * A failed request never logs the user out; it only throws an ApiError.
 */
export async function api(path, { method = "GET", body, timeout = TIMEOUT_MS } = {}) {
  let response = await send(path, { method, body, timeout, token: await getToken() });
  if (response.status === 401) {
    response = await send(path, {
      method,
      body,
      timeout,
      token: await getToken({ refresh: true }),
    });
  }

  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    throw new ApiError(
      result?.message || "Something went wrong. Please try again.",
      response.status,
      result?.errors
    );
  }
  return result;
}
