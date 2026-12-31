import type { Deal, Lead, Property } from '../lib/types';
import { commission, money } from '../lib/realestate';

function Bars({ title, rows }: { title: string; rows: { label: string; value: number; display: string }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="card">
      <h2 className="text-lg font-extrabold text-[#172333]">{title}</h2>
      <div className="mt-3 grid gap-2">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[130px_1fr_90px] items-center gap-2 text-sm">
            <span className="font-semibold">{r.label}</span>
            <div className="h-4 overflow-hidden rounded-full bg-[#e8cfc0]"><div className="h-full rounded-full bg-[#172333]" style={{ width: `${Math.round((r.value / max) * 100)}%` }} /></div>
            <span className="text-right font-bold text-[#172333]">{r.display}</span>
          </div>
        ))}
        {rows.length === 0 && <p className="text-sm text-slate-500">No data yet.</p>}
      </div>
    </div>
  );
}

export default function AnalyticsPanel({ properties, leads, deals }: { properties: Property[]; leads: Lead[]; deals: Deal[] }) {
  const byType = ['House', 'Flat', 'Plot', 'Commercial'].map((t) => {
    const list = properties.filter((p) => p.type === t);
    return { label: `${t} (${list.length})`, value: list.reduce((s, p) => s + p.price, 0), display: money(list.reduce((s, p) => s + p.price, 0)) };
  });
  const byStage = ['New Lead', 'Contacted', 'Visit Scheduled', 'Negotiation', 'Closed Won'].map((s) => {
    const list = leads.filter((l) => l.stage === s);
    return { label: `${s} (${list.length})`, value: list.reduce((sum, l) => sum + l.budget, 0), display: money(list.reduce((sum, l) => sum + l.budget, 0)) };
  });
  const bySource = [...new Set(leads.map((l) => l.source))].map((s) => {
    const n = leads.filter((l) => l.source === s).length;
    return { label: s, value: n, display: `${n} leads` };
  });
  const byAgent = [...new Set(deals.map((d) => d.agent))].map((a) => {
    const list = deals.filter((d) => d.agent === a);
    const c = list.reduce((s, d) => s + commission(d), 0);
    return { label: a, value: c, display: money(c) };
  });
  const inventory = properties.filter((p) => p.status === 'Available').reduce((s, p) => s + p.price, 0);
  return (
    <section className="grid gap-4">
      <div className="card flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#172333]">Agency report</h2>
          <p className="text-sm text-slate-500">Available inventory {money(inventory)} · {properties.length} listings · {leads.length} leads · {deals.length} deals</p>
        </div>
        <button className="btn-primary" onClick={() => window.print()}>Print report</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bars title="Inventory value by property type" rows={byType} />
        <Bars title="Lead pipeline budget by stage" rows={byStage} />
        <Bars title="Leads by source" rows={bySource} />
        <Bars title="Commission by agent (all deals)" rows={byAgent} />
      </div>
    </section>
  );
}
