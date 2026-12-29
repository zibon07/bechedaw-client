import { Chip } from "@heroui/react";

// Covers orders, payments, listings, seller requests and refund requests.
const STATUSES = {
  pending: { label: "Pending", color: "warning" },
  requested: { label: "Requested", color: "warning" },
  unpaid: { label: "Unpaid", color: "warning" },
  confirmed: { label: "Confirmed", color: "accent" },
  shipped: { label: "Shipped", color: "accent" },
  sold: { label: "Sold", color: "accent" },
  approved: { label: "Approved", color: "success" },
  delivered: { label: "Delivered", color: "success" },
  paid: { label: "Paid", color: "success" },
  rejected: { label: "Rejected", color: "danger" },
  failed: { label: "Failed", color: "danger" },
  banned: { label: "Banned", color: "danger" },
  cancelled: { label: "Cancelled", color: "default" },
  refunded: { label: "Refunded", color: "default" },
};

export default function StatusBadge({ status }) {
  const { label, color } = STATUSES[status] ?? { label: status, color: "default" };
  return (
    <Chip color={color} variant="soft" size="sm" className="whitespace-nowrap">
      {label}
    </Chip>
  );
}
