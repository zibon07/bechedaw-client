"use client";

import { Skeleton } from "@heroui/react";
import ErrorState from "@/components/ui/error-state";
import { useApi } from "@/hooks/use-api";

// Loads one dashboard's statistics and shows its loading and error states.
export default function Overview({ path, children }) {
  const { data, error, refresh } = useApi(path);

  if (data) return children(data);
  if (error) return <ErrorState message={error.message} onRetry={refresh} />;
  return (
    <div className="space-y-6" role="status" aria-label="Loading dashboard">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-36 rounded-2xl" />
        ))}
      </div>
      <Skeleton className="h-72 rounded-2xl" />
    </div>
  );
}
