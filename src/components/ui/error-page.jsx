"use client";

import { Button } from "@heroui/react";
import { useEffect } from "react";
import ButtonLink from "./button-link";
import StatusPage from "./status-page";

export default function ErrorPage({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      code="Oops"
      title="Something went wrong"
      description="We could not load this page. Please try again in a moment."
    >
      <Button onPress={() => retry()}>Try again</Button>
      <ButtonLink href="/" variant="outline">
        Back to homepage
      </ButtonLink>
    </StatusPage>
  );
}
