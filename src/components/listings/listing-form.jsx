"use client";

import { Form, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import FormError from "@/components/forms/form-error";
import ImagesInput from "@/components/forms/images-input";
import SelectInput from "@/components/forms/select-input";
import SubmitButton from "@/components/forms/submit-button";
import TextAreaInput from "@/components/forms/text-area-input";
import TextInput from "@/components/forms/text-input";
import ButtonLink from "@/components/ui/button-link";
import { api } from "@/lib/api-client";
import { CONDITION_LABELS } from "@/lib/listing-options";

const LISTINGS_PATH = "/dashboard/seller/listings";

function getPriceError(value) {
  const price = Number(value);
  if (!Number.isInteger(price)) return "Price must be a whole number";
  return price < 100 || price > 900000 ? "Price must be between ৳100 and ৳900,000" : null;
}

// Creates a listing, or edits one when "listing" is given.
export default function ListingForm({ listing, categories }) {
  const router = useRouter();
  const [images, setImages] = useState(listing?.images ?? []);
  const [isUploading, setIsUploading] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    if (!images.length) {
      setError("Please add at least one photo");
      return;
    }
    setError(null);
    setIsPending(true);
    try {
      const { message } = await api(listing ? `/listings/mine/${listing._id}` : "/listings", {
        method: listing ? "PATCH" : "POST",
        body: {
          title: fields.title.trim(),
          description: fields.description.trim(),
          price: Number(fields.price),
          categoryId: fields.categoryId,
          condition: fields.condition,
          location: fields.location.trim(),
          images,
        },
      });
      toast.success(message);
      router.push(LISTINGS_PATH);
    } catch (requestError) {
      setError(requestError.message);
      setIsPending(false);
    }
  }

  return (
    <Form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <ImagesInput
        label="Photos"
        description="Up to 6. The first one is the cover. JPG, PNG or WebP, 4 MB each."
        max={6}
        value={images}
        onChange={(links) => {
          setImages(links);
          setError(null);
        }}
        onBusyChange={setIsUploading}
      />
      <TextInput
        name="title"
        label="Title"
        placeholder="iPhone 11 64GB, black"
        defaultValue={listing?.title ?? ""}
        isRequired
        minLength={5}
        maxLength={100}
      />
      <TextAreaInput
        name="description"
        label="Description"
        placeholder="Age, faults, what is included and why you are selling it"
        rows={6}
        defaultValue={listing?.description ?? ""}
        isRequired
        minLength={20}
        maxLength={3000}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <SelectInput
          name="categoryId"
          label="Category"
          placeholder="Choose a category"
          defaultValue={listing?.categoryId}
          options={categories.map(({ _id, name }) => [_id, name])}
        />
        <SelectInput
          name="condition"
          label="Condition"
          placeholder="Choose a condition"
          defaultValue={listing?.condition}
          options={Object.entries(CONDITION_LABELS)}
        />
        <TextInput
          name="price"
          inputMode="numeric"
          label="Price (৳)"
          placeholder="28000"
          defaultValue={listing ? String(listing.price) : ""}
          isRequired
          validate={getPriceError}
        />
        <TextInput
          name="location"
          label="Location"
          placeholder="Dhanmondi, Dhaka"
          defaultValue={listing?.location ?? ""}
          isRequired
          minLength={2}
          maxLength={80}
        />
      </div>
      <FormError>{error}</FormError>
      <div className="flex flex-wrap gap-3">
        <SubmitButton isPending={isPending} isDisabled={isUploading} pendingText="Saving...">
          {listing ? "Save and send for review" : "Submit for approval"}
        </SubmitButton>
        <ButtonLink href={LISTINGS_PATH} variant="tertiary">
          Go back
        </ButtonLink>
      </div>
      <p className="text-sm text-muted">
        {listing
          ? "The listing is hidden from buyers until an admin approves your changes."
          : "An admin checks every listing before buyers can see it."}
      </p>
    </Form>
  );
}
