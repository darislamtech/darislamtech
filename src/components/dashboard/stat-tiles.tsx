export type Stat = { label: string; value: string; note?: string };

/** A row of headline numbers, each with its name above and a short explanation under it. */
export function StatTiles({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-4">
      {stats.map(({ label, value, note }) => (
        <div key={label} className="rounded-3xl border border-line bg-surface p-5 shadow-panel">
          <dt className="text-sm text-ink-2">{label}</dt>
          <dd className="mt-2 font-display text-3xl font-semibold text-ink">{value}</dd>
          {note && <dd className="mt-1 text-sm text-muted">{note}</dd>}
        </div>
      ))}
    </dl>
  );
}
