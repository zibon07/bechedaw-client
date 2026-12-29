"use client";

import { Skeleton } from "@heroui/react";
import Container from "@/components/ui/container";
import ErrorState from "@/components/ui/error-state";
import { useApi } from "@/hooks/use-api";

export default function ProfileSummary() {
  const { data: user, error, refresh } = useApi("/users/me");

  return (
    <Container className="py-10">
      {error ? (
        <ErrorState message={error.message} onRetry={refresh} />
      ) : user ? (
        <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
      ) : (
        <Skeleton className="h-8 w-56 rounded-lg" />
      )}
    </Container>
  );
}
