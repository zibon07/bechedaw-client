"use client";

import { Button, Spinner } from "@heroui/react";

export default function SubmitButton({ isPending, pendingText, children, ...props }) {
  return (
    <Button type="submit" isPending={isPending} {...props}>
      {isPending && <Spinner color="current" size="sm" />}
      {isPending ? pendingText : children}
    </Button>
  );
}
