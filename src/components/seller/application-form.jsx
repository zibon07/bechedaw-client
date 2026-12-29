"use client";

import { Form, toast } from "@heroui/react";
import { useState } from "react";
import FormError from "@/components/forms/form-error";
import ImagesInput from "@/components/forms/images-input";
import SubmitButton from "@/components/forms/submit-button";
import TextAreaInput from "@/components/forms/text-area-input";
import TextInput from "@/components/forms/text-input";
import { api } from "@/lib/api-client";

export default function ApplicationForm({ application, onSubmitted }) {
  const [documents, setDocuments] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const { businessName, businessDescription } = Object.fromEntries(
      new FormData(event.currentTarget)
    );
    if (!documents.length) {
      setError("Please add a photo of your NID or business document");
      return;
    }
    setError(null);
    setIsPending(true);
    try {
      const { message } = await api("/seller-applications", {
        method: "POST",
        body: {
          businessName: businessName.trim(),
          businessDescription: businessDescription.trim(),
          nidOrDocument: documents[0],
        },
      });
      toast.success(message);
      await onSubmitted();
    } catch (requestError) {
      setError(requestError.message);
      setIsPending(false);
    }
  }

  return (
    <Form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <TextInput
        name="businessName"
        label="Business name"
        placeholder="The name buyers will see"
        defaultValue={application?.businessName ?? ""}
        isRequired
        minLength={2}
        maxLength={80}
      />
      <TextAreaInput
        name="businessDescription"
        label="Business description"
        placeholder="What do you plan to sell, and from where?"
        defaultValue={application?.businessDescription ?? ""}
        isRequired
        minLength={10}
        maxLength={1000}
      />
      <ImagesInput
        label="NID or business document"
        description="JPG, PNG or WebP, up to 4 MB. The image is stored at an unlisted web link, so cover any number you do not want to share."
        max={1}
        value={documents}
        onChange={(links) => {
          setDocuments(links);
          setError(null);
        }}
        onBusyChange={setIsUploading}
      />
      <FormError>{error}</FormError>
      <SubmitButton isPending={isPending} isDisabled={isUploading} pendingText="Sending...">
        Send application
      </SubmitButton>
    </Form>
  );
}
