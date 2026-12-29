import "server-only";
import { headers } from "next/headers";
import { cache } from "react";
import { auth } from "./auth";

// Cached per request, so a layout and its page share one lookup.
export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() })
);
