"use client";

import { Button } from "@heroui/react";
import { DEMO_ACCOUNTS } from "@/lib/demo-accounts";

export default function DemoLogins({ pendingEmail, isDisabled, onSelect }) {
  return (
    <section
      aria-labelledby="demo-title"
      className="mb-8 rounded-2xl border border-brand-amber/60 bg-brand-amber/10 p-4"
    >
      <h2 id="demo-title" className="font-semibold">
        Just looking? Try a demo account
      </h2>
      <p className="mt-0.5 text-sm text-muted">One click logs you in. No sign-up needed.</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {DEMO_ACCOUNTS.map(({ label, email }) => (
          <Button
            key={email}
            size="sm"
            variant="secondary"
            fullWidth
            aria-label={`Try as ${label}`}
            isDisabled={isDisabled}
            isPending={pendingEmail === email}
            onPress={() => onSelect({ label, email })}
          >
            {label}
          </Button>
        ))}
      </div>
    </section>
  );
}
