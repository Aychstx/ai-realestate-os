import { useState } from 'react';
import type { Property, Visit } from '../lib/types';
import { uid, waLink } from '../lib/realestate';

export default function VisitsPanel({ visits, setVisits, properties }: { visits: Visit[]; setVisits: (v: Visit[]) => void; properties: Property[] }) {
  const [form, setForm] = useState({ lead: '', phone: '', property: '', agent: 'Ayesha Qaisar', date: '2027-01-02', time: '11:00' });
  const [error, setError] = useState('');

  const add = () => {
    if (!form.lead.trim() || !form.property.trim()) return;
    const clash = visits.some((v) => v.status === 'Scheduled' && v.agent === form.agent && v.date === form.date && v.time === form.time);
    if (clash) { setError(`Double-booking prevented: ${form.agent} already has a visit on ${form.date} at ${form.time}. Choose another time.`); return; }
    setError('');
    setVisits([{ id: uid(), ...form, status: 'Scheduled' }, ...visits]);
    setForm({ ...form, lead: '', phone: '', property: '' });
  };

  return (
    <section className="grid gap-4">
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Schedule site visit</h2>
        <p className="text-xs text-slate-500">Same agent, date and time twice is blocked automatically.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div><label className="label">Client name</label><input className="input" value={form.lead} onChange={(e) => setForm({ ...form, lead: e.target.value })} /></div>
          <div><label className="label">WhatsApp</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div><label className="label">Property</label>
            <input className="input" list="visit-properties" value={form.property} onChange={(e) => setForm({ ...form, property: e.target.value })} placeholder="Pick or type" />
            <datalist id="visit-properties">{properties.map((p) => <option key={p.id} value={`${p.title}, ${p.area}`} />)}</datalist>
          </div>
          <div><label className="label">Agent</label><input className="input" value={form.agent} onChange={(e) => setForm({ ...form, agent: e.target.value })} /></div>
          <div><label className="label">Date</label><input className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></div>
          <div><label className="label">Time</label><input className="input" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} /></div>
        </div>
        {error && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}
        <button className="btn-primary mt-3" onClick={add}>Schedule visit</button>
      </div>
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">All visits</h2>
        <div className="mt-3 grid gap-2">
          {visits.map((v) => (
            <div key={v.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f8ede5] px-3 py-2">
              <div>
                <p className="text-sm font-bold">{v.lead} — {v.property}</p>
                <p className="text-xs text-slate-500">{v.date} at {v.time} · Agent {v.agent} · {v.status}</p>
              </div>
              <div className="flex gap-1">
                <a className="btn-soft px-2 py-1 text-xs" target="_blank" rel="noreferrer" href={waLink(v.phone, `Assalamualaikum ${v.lead}, reminder: your visit to ${v.property} is on ${v.date} at ${v.time} with ${v.agent}. Please confirm.`)}>Reminder</a>
                {v.status === 'Scheduled' && <button className="btn-soft px-2 py-1 text-xs" onClick={() => setVisits(visits.map((x) => x.id === v.id ? { ...x, status: 'Completed' } : x))}>Complete</button>}
                {v.status === 'Scheduled' && <button className="btn-soft px-2 py-1 text-xs" onClick={() => setVisits(visits.map((x) => x.id === v.id ? { ...x, status: 'Cancelled' } : x))}>Cancel</button>}
                <button className="btn-soft px-2 py-1 text-xs" onClick={() => setVisits(visits.filter((x) => x.id !== v.id))}>Delete</button>
              </div>
            </div>
          ))}
          {visits.length === 0 && <p className="text-sm text-slate-500">No visits yet.</p>}
        </div>
      </div>
    </section>
  );
}
