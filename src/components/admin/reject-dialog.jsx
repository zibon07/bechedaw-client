"use client";

import ActionDialog from "@/components/dashboard/action-dialog";
import TextAreaInput from "@/components/forms/text-area-input";

// Asks for an optional reason, which is sent to the person concerned.
export default function RejectDialog({ onReject, reasonLabel = "Reason (optional)", ...props }) {
  return (
    <ActionDialog
      status="danger"
      {...props}
      onConfirm={({ reason }) => onReject(reason?.trim() || undefined)}
    >
      <TextAreaInput name="reason" label={reasonLabel} rows={3} maxLength={300} />
    </ActionDialog>
  );
}
