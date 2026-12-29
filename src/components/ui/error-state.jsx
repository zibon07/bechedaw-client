"use client";

import { Button } from "@heroui/react";
import { CloudOff } from "lucide-react";
import EmptyState from "./empty-state";

export default function ErrorState({ message, onRetry }) {
  return (
    <EmptyState
      icon={CloudOff}
      title="This could not be loaded"
      description={message}
      action={onRetry && <Button onPress={() => onRetry()}>Try again</Button>}
    />
  );
}
