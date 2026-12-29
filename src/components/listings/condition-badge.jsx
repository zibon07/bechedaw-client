import { CONDITION_LABELS } from "@/lib/listing-options";

const STYLES = {
  new: "bg-accent text-white",
  "like-new": "bg-[#d9ead9] text-accent",
  used: "bg-brand-amber text-brand-dark",
  refurbished: "bg-[#dbe6f0] text-[#1f3f5c]",
};

export default function ConditionBadge({ condition, className = "" }) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs sm:px-3 sm:py-1 font-semibold ${STYLES[condition]} ${className}`}
    >
      {CONDITION_LABELS[condition]}
    </span>
  );
}
