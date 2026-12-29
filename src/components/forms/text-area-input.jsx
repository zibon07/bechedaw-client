"use client";

import { Description, FieldError, Label, TextArea, TextField } from "@heroui/react";
import { refreshFieldError } from "@/lib/refresh-field-error";

export default function TextAreaInput({ label, placeholder, description, rows = 4, ...props }) {
  return (
    <TextField fullWidth {...props}>
      <Label>{label}</Label>
      <TextArea rows={rows} placeholder={placeholder} onInput={refreshFieldError} />
      {description && <Description>{description}</Description>}
      <FieldError />
    </TextField>
  );
}
