"use client";

import { toast } from "@heroui/react";

// UI only, as the assignment asks: nothing is stored, and the message says so.
export default function NewsletterForm() {
  function handleSubmit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    toast.info("The newsletter is coming soon", {
      description: "Your email address was not saved.",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-2">
      <input
        type="email"
        name="email"
        required
        aria-label="Email address"
        placeholder="you@example.com"
        className="h-11 min-w-0 flex-1 rounded-full border border-white/25 bg-white/10 px-5 text-white outline-none placeholder:text-white/60 focus:border-brand-amber"
      />
      <button
        type="submit"
        className="h-11 shrink-0 cursor-pointer rounded-full bg-brand-amber px-5 font-medium text-brand-dark transition-opacity hover:opacity-90"
      >
        Subscribe
      </button>
    </form>
  );
}
