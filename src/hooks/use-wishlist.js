"use client";

import { toast } from "@heroui/react";
import { useState } from "react";
import { api } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import { useApi } from "./use-api";

export function useWishlist(listingId) {
  const { data: session } = authClient.useSession();
  const canSave = Boolean(session) && session.user.role !== "admin";
  const { data: ids, refresh } = useApi(canSave ? "/wishlist/ids" : null);
  const [isPending, setIsPending] = useState(false);
  const isSaved = Boolean(ids?.includes(listingId));

  async function toggle() {
    setIsPending(true);
    try {
      const { message } = await api(`/wishlist/${listingId}`, {
        method: isSaved ? "DELETE" : "PUT",
      });
      await refresh();
      toast.success(message);
    } catch (error) {
      toast.danger(error.message);
    } finally {
      setIsPending(false);
    }
  }

  return { isSaved, isPending, toggle };
}
