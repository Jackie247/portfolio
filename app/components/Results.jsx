// Spans rather than a list so this can sit inside buttons
export default function Results({ results, className = "" }) {
  if (!results?.length) return null;

  return (
    <span className={`grid grid-cols-2 gap-2.5 sm:grid-cols-3 ${className}`}>
      {results.map(({ value, label }) => (
        <span
          key={label}
          className="flex flex-col gap-1 rounded-2xl border border-line px-4 py-3"
        >
          <span className="text-2xl font-semibold tracking-tight tabular-nums">
            {value}
          </span>
          <span className="text-[13px] leading-snug text-muted">{label}</span>
        </span>
      ))}
    </span>
  );
}
