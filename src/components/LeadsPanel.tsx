import { useState } from 'react';
import type { Lead, LeadStage } from '../lib/types';
import { leadScore, money, uid, waLink } from '../lib/realestate';

const STAGES: LeadStage[] = ['New Lead', 'Contacted', 'Visit Scheduled', 'Negotiation', 'Closed Won', 'Closed Lost'];

export default function LeadsPanel({ leads, setLeads }: { leads: Lead[]; setLeads: (l: Lead[]) => void }) {
  const [q, setQ] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', interest: '', budget: 0, area: '', source: 'WhatsApp', agent: 'Ayesha Qaisar' });
  const shown = leads.filter((l) => `${l.name} ${l.interest} ${l.area}`.toLowerCase().includes(q.toLowerCase()));

  const add = () => {
    if (!form.name.trim() || !form.phone.trim()) return;
    setLeads([{ id: uid(), ...form, stage: 'New Lead', followUp: 'Today' }, ...leads]);
    setForm({ ...form, name: '', phone: '', interest: '', budget: 0, area: '' });
  };
  const move = (lead: Lead, dir: 1 | -1) => {
    const next = STAGES[Math.min(STAGES.length - 1, Math.max(0, STAGES.indexOf(lead.stage) + dir))];
    setLeads(leads.map((l) => (l.id === lead.id ? { ...l, stage: next } : l)));
  };

  return (
    <section className="grid gap-4">
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Add lead</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div><label className="label">Name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">WhatsApp</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0300 1234567" /></div>
          <div><label className="label">Looking for</label><input className="input" value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} placeholder="5 Marla house" /></div>
          <div><label className="label">Budget (PKR)</label><input className="input" type="number" min={0} value={form.budget || ''} onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })} /></div>
          <div><label className="label">Preferred area</label><input className="input" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} /></div>
          <div><label className="label">Source</label><select className="input" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })}>{['WhatsApp', 'Instagram', 'Website', 'Referral', 'Walk-in'].map((s) => <option key={s}>{s}</option>)}</select></div>
          <div><label className="label">Agent</label><input className="input" value={form.agent} onChange={(e) => setForm({ ...form, agent: e.target.value })} /></div>
        </div>
        <button className="btn-primary mt-3" onClick={add}>Add lead</button>
      </div>
      <div className="card">
        <input className="input max-w-xs" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search leads…" />
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          {STAGES.slice(0, 5).map((stage) => (
            <div key={stage} className="rounded-2xl bg-[#f8ede5] p-3">
              <h3 className="text-sm font-extrabold text-[#172333]">{stage} <span className="text-slate-500">({shown.filter((l) => l.stage === stage).length})</span></h3>
              <div className="mt-2 grid gap-2">
                {shown.filter((l) => l.stage === stage).map((l) => (
                  <article key={l.id} className="rounded-xl bg-white p-3 ring-1 ring-[#e8cfc0]">
                    <div className="flex justify-between gap-2"><p className="text-sm font-bold">{l.name}</p><span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-extrabold text-green-700">{leadScore(l)}%</span></div>
                    <p className="text-xs text-slate-500">{l.interest} · {l.area} · Budget {money(l.budget)}</p>
                    <p className="text-xs text-slate-500">{l.source} · Agent {l.agent} · Follow-up {l.followUp}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      <button className="btn-soft px-2 py-1 text-xs" onClick={() => move(l, -1)}>Back</button>
                      <button className="btn-soft px-2 py-1 text-xs" onClick={() => move(l, 1)}>Next</button>
                      <a className="btn-soft px-2 py-1 text-xs" target="_blank" rel="noreferrer" href={waLink(l.phone, `Assalamualaikum ${l.name}, following up on your search for ${l.interest} in ${l.area}. I have options within ${money(l.budget)}. When can we schedule a visit?`)}>WhatsApp</a>
                      <button className="btn-soft px-2 py-1 text-xs" onClick={() => setLeads(leads.filter((x) => x.id !== l.id))}>Delete</button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
