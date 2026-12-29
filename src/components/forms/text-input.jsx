"use client";

import { Description, FieldError, Input, Label, TextField } from "@heroui/react";

export default function TextInput({ label, placeholder, description, autoComplete, ...props }) {
  return (
    <TextField fullWidth {...props}>
      <Label>{label}</Label>
      <Input placeholder={placeholder} autoComplete={autoComplete} />
      {description && <Description>{description}</Description>}
      <FieldError />
    </TextField>
  );
}
