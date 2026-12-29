"use client";

import { Spinner } from "@heroui/react";
import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { uploadImage } from "@/lib/upload-image";
import { getImageError, IMAGE_TYPES } from "@/lib/validation";

// Uploads as soon as pictures are chosen and reports the finished links.
export default function ImagesInput({ label, description, max, value, onChange, onBusyChange }) {
  const [uploading, setUploading] = useState(0);
  const [error, setError] = useState(null);
  const room = max - value.length;

  async function handleChange(event) {
    const chosen = [...event.target.files];
    event.target.value = "";
    if (!chosen.length) return;

    const problem =
      chosen.length > room
        ? `You can add ${room} more ${room === 1 ? "image" : "images"}`
        : chosen.map(getImageError).find(Boolean);
    setError(problem ?? null);
    if (problem) return;

    setUploading(chosen.length);
    onBusyChange?.(true);
    const results = await Promise.allSettled(chosen.map(uploadImage));
    const links = results.filter((item) => item.status === "fulfilled").map((item) => item.value);
    const failure = results.find((item) => item.status === "rejected");
    if (failure) setError(failure.reason.message);
    if (links.length) onChange([...value, ...links]);
    setUploading(0);
    onBusyChange?.(false);
  }

  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium">{label}</legend>
      <p className="mb-3 text-sm text-muted">{description}</p>
      <div className="flex flex-wrap gap-3">
        {value.map((src, index) => (
          <div key={src} className="relative size-24 overflow-hidden rounded-xl border border-border">
            <Image src={src} alt={`Image ${index + 1}`} fill sizes="96px" className="object-cover" />
            <button
              type="button"
              aria-label={`Remove image ${index + 1}`}
              onClick={() => onChange(value.filter((item) => item !== src))}
              className="absolute right-1 top-1 grid size-6 cursor-pointer place-items-center rounded-full bg-surface text-danger shadow"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        ))}
        {uploading > 0 && (
          <div className="grid size-24 place-items-center rounded-xl border border-border">
            <Spinner size="sm" aria-label="Uploading" />
          </div>
        )}
        {room > 0 && !uploading && (
          <label className="grid size-24 cursor-pointer place-items-center rounded-xl border border-dashed border-border bg-surface-secondary text-muted focus-within:ring-2 focus-within:ring-accent hover:border-accent hover:text-accent">
            <input
              type="file"
              accept={IMAGE_TYPES.join(",")}
              multiple={max > 1}
              onChange={handleChange}
              className="sr-only"
              aria-label={label}
            />
            <ImagePlus className="size-6" aria-hidden="true" />
          </label>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}
