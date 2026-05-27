export function DataState({ loading, error, empty, children }) {
  if (loading) {
    return (
      <div className="grid gap-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-20 animate-pulse rounded-lg border border-white/10 bg-white/[0.06]" />
        ))}
      </div>
    );
  }

  if (error) return <div className="rounded-lg border border-red-400/25 bg-red-500/10 p-4 text-sm text-red-100">{error}</div>;
  if (empty) return <div className="rounded-lg border border-white/10 bg-white/[0.05] p-8 text-center text-white/55">Sin registros todavía.</div>;
  return children;
}
