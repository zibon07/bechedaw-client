"use client";

import { Camera } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getImageError, IMAGE_TYPES } from "@/lib/validation";

export default function AvatarPicker({ currentImage, onSelect }) {
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState(null);
  const previewRef = useRef(null);

  function replacePreview(url) {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = url;
    setPreview(url);
  }

  useEffect(
    () => () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    },
    []
  );

  function handleChange(event) {
    const file = event.target.files[0];
    if (!file) return;
    const problem = getImageError(file);
    setError(problem);
    replacePreview(problem ? null : URL.createObjectURL(file));
    onSelect(problem ? null : file);
  }

  const image = preview ?? currentImage;

  return (
    <div className="flex items-center gap-4">
      <label className="relative grid size-16 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border border-dashed border-border bg-surface-secondary text-muted transition-colors focus-within:ring-2 focus-within:ring-accent hover:border-accent hover:text-accent">
        <input
          type="file"
          accept={IMAGE_TYPES.join(",")}
          onChange={handleChange}
          className="sr-only"
          aria-label="Choose a profile photo"
        />
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element -- local preview, nothing to optimise
          <img src={image} alt="" className="size-full object-cover" />
        ) : (
          <Camera className="size-5" aria-hidden="true" />
        )}
      </label>
      <div className="text-sm">
        <p className="font-medium">Profile photo</p>
        {error ? (
          <p role="alert" className="text-danger">
            {error}
          </p>
        ) : (
          <p className="text-muted">Optional. JPG, PNG or WebP, up to 4 MB.</p>
        )}
      </div>
    </div>
  );
}
