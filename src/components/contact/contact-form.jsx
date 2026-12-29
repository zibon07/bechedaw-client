"use client";

import { Button, FieldError, Form, Label, TextArea, TextField } from "@heroui/react";
import TextInput from "@/components/forms/text-input";
import { CONTACT } from "@/lib/contact-details";

// Opens the visitor's own email app with the message filled in.
export default function ContactForm() {
  function handleSubmit(event) {
    event.preventDefault();
    const { name, subject, message } = Object.fromEntries(
      new FormData(event.currentTarget)
    );
    const body = `${message.trim()}\n\n${name.trim()}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <Form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <h2 className="text-2xl font-bold">Write to us</h2>
      <TextInput name="name" label="Your name" autoComplete="name" isRequired maxLength={60} />
      <TextInput name="subject" label="Subject" isRequired maxLength={100} />
      <TextField name="message" isRequired minLength={10} maxLength={1500} fullWidth>
        <Label>Message</Label>
        <TextArea rows={5} />
        <FieldError />
      </TextField>
      <Button type="submit">Open in email app</Button>
      <p className="text-sm text-muted">
        This opens your email app with the message ready to send.
      </p>
    </Form>
  );
}
