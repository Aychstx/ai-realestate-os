export default function StatsBar({ stats }: { stats: { label: string; value: string; hint: string }[] }) {
  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Real estate summary">
      {stats.map((s) => (
        <div key={s.label} className="card">
          <p className="text-2xl font-extrabold text-[#172333]">{s.value}</p>
          <p className="mt-1 text-sm font-semibold">{s.label}</p>
          <p className="text-xs text-slate-500">{s.hint}</p>
        </div>
      ))}
    </section>
  );
}
