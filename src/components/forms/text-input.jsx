"use client";

import { Description, FieldError, Input, Label, TextField } from "@heroui/react";
import { refreshFieldError } from "@/lib/refresh-field-error";

export default function TextInput({ label, placeholder, description, autoComplete, ...props }) {
  return (
    <TextField fullWidth {...props}>
      <Label>{label}</Label>
      <Input
        placeholder={placeholder}
        autoComplete={autoComplete}
        onInput={refreshFieldError}
      />
      {description && <Description>{description}</Description>}
      <FieldError />
    </TextField>
  );
}
