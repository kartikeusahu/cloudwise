export function Metric({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return <div className="panel p-5"><p className="text-sm muted">{label}</p><p className="mt-2 text-2xl font-bold text-[#102b4e]">{value}</p>{hint && <p className="mt-1 text-xs muted">{hint}</p>}</div>;
}
