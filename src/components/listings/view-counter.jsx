"use client";

import { useEffect } from "react";

// Counts one view per listing per browser tab, so refreshing adds nothing.
export default function ViewCounter({ listingId }) {
  useEffect(() => {
    const key = `viewed-${listingId}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      return;
    }
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings/${listingId}/view`, {
      method: "POST",
      keepalive: true,
    }).catch(() => {});
  }, [listingId]);

  return null;
}
