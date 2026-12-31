import { useState } from 'react';
import type { Property, PropertyStatus, PropertyType } from '../lib/types';
import { fullMoney, uid, waLink } from '../lib/realestate';

const STATUSES: PropertyStatus[] = ['Available', 'Reserved', 'Sold', 'Rented'];
const TYPES: PropertyType[] = ['House', 'Flat', 'Plot', 'Commercial'];

export default function PropertiesPanel({ properties, setProperties }: { properties: Property[]; setProperties: (p: Property[]) => void }) {
  const [q, setQ] = useState('');
  const [type, setType] = useState('All');
  const [form, setForm] = useState({ title: '', type: 'House' as PropertyType, city: 'Rawalpindi', area: '', size: '', beds: 3, price: 0, agent: 'Ayesha Qaisar' });
  const shown = properties.filter((p) => (type === 'All' || p.type === type) && `${p.title} ${p.area} ${p.city}`.toLowerCase().includes(q.toLowerCase()));

  const add = () => {
    if (!form.title.trim() || form.price <= 0) return;
    setProperties([{ id: uid(), ...form, status: 'Available', featured: false }, ...properties]);
    setForm({ ...form, title: '', area: '', size: '', price: 0 });
  };

  return (
    <section className="grid gap-4">
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Add property</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div><label className="label">Title</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="10 Marla Designer House" /></div>
          <div><label className="label">Type</label><select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as PropertyType })}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
          <div><label className="label">City</label><input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
          <div><label className="label">Area</label><input className="input" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} placeholder="Bahria Town Phase 8" /></div>
          <div><label className="label">Size</label><input className="input" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} placeholder="10 Marla" /></div>
          <div><label className="label">Beds</label><input className="input" type="number" min={0} value={form.beds} onChange={(e) => setForm({ ...form, beds: Number(e.target.value) })} /></div>
          <div><label className="label">Price (PKR)</label><input className="input" type="number" min={0} value={form.price || ''} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} placeholder="48500000" /></div>
          <div><label className="label">Agent</label><input className="input" value={form.agent} onChange={(e) => setForm({ ...form, agent: e.target.value })} /></div>
        </div>
        <button className="btn-primary mt-3" onClick={add}>Add property</button>
      </div>
      <div className="card">
        <div className="flex flex-wrap gap-2">
          <input className="input max-w-xs" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title, area, city…" />
          {['All', ...TYPES].map((t) => (
            <button key={t} onClick={() => setType(t)} className={`rounded-full px-3 py-1 text-sm font-semibold ${type === t ? 'bg-[#172333] text-white' : 'bg-[#e8cfc0] text-[#172333]'}`}>{t}</button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <article key={p.id} className="rounded-2xl bg-[#f8ede5] p-4 ring-1 ring-[#e8cfc0]">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-extrabold text-[#172333]">{p.title}</h3>
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${p.status === 'Available' ? 'bg-green-100 text-green-700' : p.status === 'Reserved' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'}`}>{p.status}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{p.type} · {p.size}{p.beds ? ` · ${p.beds} bed` : ''} · {p.area}, {p.city}</p>
              <p className="mt-2 text-lg font-extrabold text-[#172333]">{fullMoney(p.price)}</p>
              <p className="text-xs text-slate-500">Agent: {p.agent}{p.featured ? ' · Featured' : ''}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <select className="input w-auto py-1 text-xs" value={p.status} onChange={(e) => setProperties(properties.map((x) => x.id === p.id ? { ...x, status: e.target.value as PropertyStatus } : x))}>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button className="btn-soft text-xs" onClick={() => setProperties(properties.map((x) => x.id === p.id ? { ...x, featured: !x.featured } : x))}>{p.featured ? 'Unfeature' : 'Feature'}</button>
                <a className="btn-soft text-xs" target="_blank" rel="noreferrer" href={waLink('0371 3581114', `Assalamualaikum, I am interested in ${p.title}, ${p.area}, ${p.city} (${fullMoney(p.price)}). Please share details.`)}>Enquire</a>
                <button className="btn-soft text-xs" onClick={() => setProperties(properties.filter((x) => x.id !== p.id))}>Delete</button>
              </div>
            </article>
          ))}
          {shown.length === 0 && <p className="text-sm text-slate-500">No properties match. Add one above.</p>}
        </div>
      </div>
    </section>
  );
}
