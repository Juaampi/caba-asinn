export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <article className="glass-panel rounded-[2rem] p-6">
      <p className="text-xs uppercase tracking-[0.22em] text-muted">{label}</p>
      <p className="mt-4 text-4xl font-semibold text-foreground">{value}</p>
      <p className="mt-3 text-sm text-muted">{hint}</p>
    </article>
  );
}
