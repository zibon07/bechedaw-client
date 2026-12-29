"use client";

import { Description, FieldError, InputGroup, Label, TextField } from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { refreshFieldError } from "@/lib/refresh-field-error";

export default function PasswordInput({ label, description, autoComplete, ...props }) {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <TextField fullWidth isRequired type={isVisible ? "text" : "password"} {...props}>
      <Label>{label}</Label>
      <InputGroup>
        <InputGroup.Input onInput={refreshFieldError} autoComplete={autoComplete} />
        <InputGroup.Suffix>
          <button
            type="button"
            onClick={() => setIsVisible(!isVisible)}
            aria-label={isVisible ? "Hide password" : "Show password"}
            className="cursor-pointer rounded p-1 text-muted hover:text-foreground"
          >
            <Icon className="size-4" aria-hidden="true" />
          </button>
        </InputGroup.Suffix>
      </InputGroup>
      {description && <Description>{description}</Description>}
      <FieldError />
    </TextField>
  );
}
