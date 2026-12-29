"use client";

import useSWR from "swr";
import { api } from "@/lib/api-client";

// Pass null as the path to wait, for example until a filter is ready.
export function useApi(path, options) {
  const { data: result, error, isLoading, mutate } = useSWR(path, (key) => api(key), {
    keepPreviousData: true,
    shouldRetryOnError: false,
    ...options,
  });
  return { data: result?.data, meta: result?.meta, error, isLoading, refresh: mutate };
}
