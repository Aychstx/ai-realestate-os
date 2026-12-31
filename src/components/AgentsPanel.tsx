import { useState } from 'react';
import type { Agent, Deal, Lead, Property } from '../lib/types';
import { commission, money, uid, waLink } from '../lib/realestate';

export default function AgentsPanel({ agents, setAgents, deals, leads, properties }: { agents: Agent[]; setAgents: (a: Agent[]) => void; deals: Deal[]; leads: Lead[]; properties: Property[] }) {
  const [form, setForm] = useState({ name: '', phone: '', area: '', target: 50000000 });
  const add = () => {
    if (!form.name.trim()) return;
    setAgents([{ id: uid(), ...form, active: true }, ...agents]);
    setForm({ name: '', phone: '', area: '', target: 50000000 });
  };
  return (
    <section className="grid gap-4">
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Add agent</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div><label className="label">Name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">WhatsApp</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div><label className="label">Territory</label><input className="input" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} /></div>
          <div><label className="label">Sales target (PKR)</label><input className="input" type="number" min={0} value={form.target || ''} onChange={(e) => setForm({ ...form, target: Number(e.target.value) })} /></div>
        </div>
        <button className="btn-primary mt-3" onClick={add}>Add agent</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {agents.map((a) => {
          const sold = deals.filter((d) => d.agent === a.name && d.stage === 'Completed').reduce((s, d) => s + d.amount, 0);
          const earned = deals.filter((d) => d.agent === a.name && d.stage === 'Completed').reduce((s, d) => s + commission(d), 0);
          const pct = a.target ? Math.min(100, Math.round((sold / a.target) * 100)) : 0;
          return (
            <article key={a.id} className="card">
              <div className="flex items-start justify-between gap-2">
                <div><h3 className="font-extrabold text-[#172333]">{a.name}</h3><p className="text-xs text-slate-500">{a.area} · {a.phone}</p></div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${a.active ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'}`}>{a.active ? 'Active' : 'Off duty'}</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl bg-[#f8ede5] p-2"><p className="text-base font-extrabold text-[#172333]">{properties.filter((p) => p.agent === a.name).length}</p>Listings</div>
                <div className="rounded-xl bg-[#f8ede5] p-2"><p className="text-base font-extrabold text-[#172333]">{leads.filter((l) => l.agent === a.name).length}</p>Leads</div>
                <div className="rounded-xl bg-[#f8ede5] p-2"><p className="text-base font-extrabold text-[#172333]">{money(earned)}</p>Commission</div>
              </div>
              <p className="mt-3 text-xs font-semibold">Target {money(a.target)} · Sold {money(sold)} · {pct}%</p>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-[#e8cfc0]"><div className="h-full rounded-full bg-[#172333]" style={{ width: `${pct}%` }} /></div>
              <div className="mt-3 flex gap-1">
                <button className="btn-soft px-2 py-1 text-xs" onClick={() => setAgents(agents.map((x) => x.id === a.id ? { ...x, active: !x.active } : x))}>{a.active ? 'Set off duty' : 'Set active'}</button>
                <a className="btn-soft px-2 py-1 text-xs" target="_blank" rel="noreferrer" href={waLink(a.phone, `Assalamualaikum ${a.name}, please share today's visit and lead updates.`)}>WhatsApp</a>
                <button className="btn-soft px-2 py-1 text-xs" onClick={() => setAgents(agents.filter((x) => x.id !== a.id))}>Delete</button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
