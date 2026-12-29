"use client";

import { toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { resetApiState } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";

export function useLogout() {
  const router = useRouter();

  return async function logout() {
    const { error } = await authClient.signOut();
    if (error) {
      toast.danger("Could not log you out. Please try again.");
      return;
    }
    await resetApiState();
    toast.success("You are logged out");
    router.push("/");
    router.refresh();
  };
}
