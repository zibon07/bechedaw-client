"use client";

import { AlertDialog, Button, Form, toast } from "@heroui/react";
import { useState } from "react";
import SubmitButton from "@/components/forms/submit-button";
import FormError from "@/components/forms/form-error";

/**
 * A button that asks for confirmation before it does anything. Fields placed
 * inside are passed to onConfirm as an object. The dialog stays open on errors.
 */
export default function ActionDialog({
  label,
  title,
  description,
  confirmLabel = label,
  status = "accent",
  buttonProps,
  onConfirm,
  children,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);

  function changeOpen(open) {
    if (isPending) return;
    setError(null);
    setIsOpen(open);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setError(null);
    setIsPending(true);
    try {
      const message = await onConfirm(fields);
      setIsOpen(false);
      if (message) toast.success(message);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsPending(false);
    }
  }

  return (
    <>
      <Button size="sm" variant="outline" {...buttonProps} onPress={() => changeOpen(true)}>
        {buttonProps?.children ?? label}
      </Button>
      <AlertDialog.Backdrop isOpen={isOpen} onOpenChange={changeOpen}>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-md">
            <Form onSubmit={handleSubmit} className="space-y-5">
              <AlertDialog.Header>
                <AlertDialog.Icon status={status} />
                <AlertDialog.Heading>{title}</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body className="space-y-4">
                {description && <p className="text-muted">{description}</p>}
                {children}
                <FormError>{error}</FormError>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button variant="tertiary" isDisabled={isPending} onPress={() => changeOpen(false)}>
                  Go back
                </Button>
                <SubmitButton
                  variant={status === "danger" ? "danger" : "primary"}
                  isPending={isPending}
                  pendingText="Please wait..."
                >
                  {confirmLabel}
                </SubmitButton>
              </AlertDialog.Footer>
            </Form>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </>
  );
}
