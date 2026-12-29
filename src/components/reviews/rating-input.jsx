"use client";

import { Star } from "lucide-react";
import { useState } from "react";

const LABELS = ["Poor", "Fair", "Good", "Very good", "Excellent"];

// Radio buttons underneath, so arrow keys and screen readers work as usual.
export default function RatingInput({ name = "rating" }) {
  const [rating, setRating] = useState(5);

  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium">Your rating</legend>
      <div className="flex items-center gap-1">
        {LABELS.map((label, index) => {
          const value = index + 1;
          return (
            <label
              key={value}
              className="cursor-pointer rounded-md p-0.5 has-focus-visible:ring-2 has-focus-visible:ring-accent"
            >
              <input
                type="radio"
                name={name}
                value={value}
                checked={rating === value}
                onChange={() => setRating(value)}
                className="sr-only"
              />
              <span className="sr-only">
                {value} {value === 1 ? "star" : "stars"}, {label}
              </span>
              <Star
                aria-hidden="true"
                className={`size-7 ${
                  value <= rating ? "fill-brand-amber text-brand-amber" : "text-border"
                }`}
              />
            </label>
          );
        })}
        <span className="ml-2 text-sm text-muted">{LABELS[rating - 1]}</span>
      </div>
    </fieldset>
  );
}
