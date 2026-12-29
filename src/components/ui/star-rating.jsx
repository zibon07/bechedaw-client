import { Star } from "lucide-react";

export default function StarRating({ rating, className = "size-4" }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          className={`${className} ${
            star <= Math.round(rating) ? "fill-brand-amber text-brand-amber" : "text-border"
          }`}
        />
      ))}
    </span>
  );
}
