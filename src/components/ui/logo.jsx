import Link from "next/link";

// A price tag with a check mark: second-hand goods from verified sellers.
export default function Logo({ inverted = false }) {
  return (
    <Link
      href="/"
      aria-label="Bechedaw.com home"
      className="inline-flex shrink-0 items-center gap-2 rounded-md"
    >
      <svg viewBox="0 0 40 40" className="size-9" aria-hidden="true">
        <path
          d="M4 9a5 5 0 0 1 5-5h12.6a5 5 0 0 1 3.5 1.5l9.4 9.4a5 5 0 0 1 0 7.1L22 34.5a5 5 0 0 1-7.1 0L5.5 25.1A5 5 0 0 1 4 21.6z"
          className={inverted ? "fill-brand-amber" : "fill-accent"}
        />
        <circle
          cx="12"
          cy="12"
          r="2.8"
          className={inverted ? "fill-brand-dark" : "fill-brand-amber"}
        />
        <path
          d="m14.5 20.5 4.6 4.6 8.4-8.4"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={inverted ? "stroke-brand-dark" : "stroke-white"}
        />
      </svg>
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          inverted ? "text-white" : "text-accent"
        }`}
      >
        Bechedaw
        <span className={inverted ? "text-brand-amber" : "text-muted"}>.com</span>
      </span>
    </Link>
  );
}
