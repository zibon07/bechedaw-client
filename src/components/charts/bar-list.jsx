// Ranked horizontal bars with the value at the end. items: [{ label, value, hint }]
export default function BarList({ items, emptyText = "Nothing to show yet." }) {
  const max = Math.max(...items.map(({ value }) => value), 0);
  if (!max) return <p className="py-10 text-center text-muted">{emptyText}</p>;

  return (
    <ul className="space-y-4">
      {items.map(({ label, value, hint }) => (
        <li key={label}>
          <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
            <span className="min-w-0 truncate font-medium">{label}</span>
            <span className="shrink-0 tabular-nums">
              {hint && <span className="mr-3 text-muted">{hint}</span>}
              <span className="font-semibold">{value}</span>
            </span>
          </div>
          <div className="h-2.5 rounded-r bg-surface-secondary">
            <div
              className="h-full rounded-r bg-[#23805a]"
              style={{ width: `${(value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
