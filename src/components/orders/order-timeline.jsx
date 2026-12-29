import { Check, X } from "lucide-react";
import { formatDateTime } from "@/lib/format";

const STEPS = [
  { status: "pending", label: "Order placed" },
  { status: "confirmed", label: "Payment confirmed" },
  { status: "shipped", label: "Shipped by the seller" },
  { status: "delivered", label: "Delivered" },
];
const END_LABELS = { cancelled: "Order cancelled", refunded: "Payment refunded" };

export default function OrderTimeline({ history, status }) {
  const dates = Object.fromEntries(history.map((entry) => [entry.status, entry.at]));
  const endLabel = END_LABELS[status];
  // A closed order shows what happened, without the steps that never will.
  const steps = endLabel
    ? [...STEPS.filter((step) => dates[step.status]), { status, label: endLabel, isEnd: true }]
    : STEPS;

  return (
    <ol>
      {steps.map(({ status: step, label, isEnd }, index) => {
        const date = dates[step];
        const Icon = isEnd ? X : Check;
        return (
          <li key={step} className="relative flex gap-4 pb-6 last:pb-0">
            {index < steps.length - 1 && (
              <span
                className={`absolute left-3.5 top-7 h-[calc(100%-1.75rem)] w-0.5 ${
                  dates[steps[index + 1].status] ? "bg-accent" : "bg-border"
                }`}
              />
            )}
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-full ${
                isEnd
                  ? "bg-danger text-white"
                  : date
                    ? "bg-accent text-white"
                    : "border-2 border-border bg-surface"
              }`}
            >
              {date && <Icon className="size-4" aria-hidden="true" />}
            </span>
            <div className={date ? "" : "text-muted"}>
              <p className="font-medium leading-7">{label}</p>
              <p className="text-sm text-muted">{date ? formatDateTime(date) : "Not yet"}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
