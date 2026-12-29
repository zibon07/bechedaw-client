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
      className={`rounded-full px-3 py-1 text-xs font-semibold ${STYLES[condition]} ${className}`}
    >
      {CONDITION_LABELS[condition]}
    </span>
  );
}
