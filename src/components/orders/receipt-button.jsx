"use client";

import { Button, toast } from "@heroui/react";
import { Download } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api-client";
import { downloadReceipt } from "@/lib/receipt";

export default function ReceiptButton({ orderId, ...props }) {
  const [isPending, setIsPending] = useState(false);

  async function handlePress() {
    setIsPending(true);
    try {
      const { data: order } = await api(`/orders/${orderId}`);
      await downloadReceipt(order);
    } catch (error) {
      console.error(error);
      toast.danger("The receipt could not be created. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Button variant="outline" isPending={isPending} onPress={handlePress} {...props}>
      <Download className="size-4" aria-hidden="true" />
      {isPending ? "Preparing..." : "Download receipt"}
    </Button>
  );
}
