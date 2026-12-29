import Link from "next/link";

export default function StatCard({ icon: Icon, label, value, hint, href }) {
  const content = (
    <>
      <span className="grid size-10 place-items-center rounded-xl bg-surface-secondary text-accent">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="mt-4 block text-sm text-muted">{label}</span>
      <span className="block break-words font-display text-2xl font-bold">{value}</span>
      {hint && <span className="mt-1 block text-sm text-muted">{hint}</span>}
    </>
  );
  const className = "block rounded-2xl border border-border bg-surface p-5";

  return href ? (
    <Link href={href} className={`${className} transition-colors hover:border-accent`}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}
