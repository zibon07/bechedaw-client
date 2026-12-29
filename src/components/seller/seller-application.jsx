"use client";

import { Skeleton } from "@heroui/react";
import { BadgeCheck, CircleX, Clock } from "lucide-react";
import EmptyState from "@/components/ui/empty-state";
import ErrorState from "@/components/ui/error-state";
import ButtonLink from "@/components/ui/button-link";
import { useApi } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";
import ApplicationForm from "./application-form";

// Shows where a seller request stands, or the form when one can be sent.
export default function SellerApplication({ sellerStatus }) {
  const { data: application, error, isLoading, refresh } = useApi("/seller-applications/mine");

  if (error) return <ErrorState message={error.message} onRetry={refresh} />;
  if (isLoading) return <Skeleton className="h-80 max-w-2xl rounded-2xl" />;

  if (application?.status === "pending") {
    return (
      <EmptyState
        icon={Clock}
        title="Your application is being reviewed"
        description={`"${application.businessName}" was sent on ${formatDate(
          application.createdAt
        )}. You will get a notification when an admin decides.`}
      />
    );
  }
  if (application?.status === "approved" && sellerStatus !== "rejected") {
    return (
      <EmptyState
        icon={BadgeCheck}
        title="You are an approved seller"
        description="Your seller dashboard is ready."
        action={<ButtonLink href="/dashboard">Open seller dashboard</ButtonLink>}
      />
    );
  }

  const isRejected = application?.status === "rejected" || sellerStatus === "rejected";
  return (
    <div className="space-y-6">
      {isRejected && (
        <div className="flex max-w-2xl gap-3 rounded-2xl bg-danger/10 p-5">
          <CircleX className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
          <div>
            <p className="font-semibold">Your seller request was not approved</p>
            <p className="mt-1 text-sm">
              {application?.reason
                ? `Reason: ${application.reason}`
                : "Check your details and send them again."}
            </p>
          </div>
        </div>
      )}
      <ApplicationForm application={application} onSubmitted={refresh} />
    </div>
  );
}
