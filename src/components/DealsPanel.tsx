import { useState } from 'react';
import type { Deal, DealStage } from '../lib/types';
import { commission, fullMoney, money, uid, waLink } from '../lib/realestate';

const STAGES: DealStage[] = ['Offer', 'Token Paid', 'Agreement', 'Registry', 'Completed', 'Cancelled'];

export default function DealsPanel({ deals, setDeals }: { deals: Deal[]; setDeals: (d: Deal[]) => void }) {
  const [form, setForm] = useState({ property: '', buyer: '', phone: '', agent: 'Ayesha Qaisar', amount: 0, token: 0, commissionRate: 2 });
  const open = deals.filter((d) => d.stage !== 'Completed' && d.stage !== 'Cancelled');
  const earned = deals.filter((d) => d.stage === 'Completed').reduce((s, d) => s + commission(d), 0);
  const expected = open.reduce((s, d) => s + commission(d), 0);

  const add = () => {
    if (!form.property.trim() || form.amount <= 0) return;
    setDeals([{ id: uid(), ...form, stage: 'Offer' }, ...deals]);
    setForm({ ...form, property: '', buyer: '', phone: '', amount: 0, token: 0 });
  };

  return (
    <section className="grid gap-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="card"><p className="text-2xl font-extrabold text-[#172333]">{money(open.reduce((s, d) => s + d.amount, 0))}</p><p className="text-sm font-semibold">Open deal value</p><p className="text-xs text-slate-500">{open.length} deals in progress</p></div>
        <div className="card"><p className="text-2xl font-extrabold text-[#172333]">{money(expected)}</p><p className="text-sm font-semibold">Expected commission</p><p className="text-xs text-slate-500">From open deals</p></div>
        <div className="card"><p className="text-2xl font-extrabold text-[#172333]">{money(earned)}</p><p className="text-sm font-semibold">Commission earned</p><p className="text-xs text-slate-500">Completed deals</p></div>
      </div>
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Add deal</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div><label className="label">Property</label><input className="input" value={form.property} onChange={(e) => setForm({ ...form, property: e.target.value })} /></div>
          <div><label className="label">Buyer</label><input className="input" value={form.buyer} onChange={(e) => setForm({ ...form, buyer: e.target.value })} /></div>
          <div><label className="label">WhatsApp</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div><label className="label">Agent</label><input className="input" value={form.agent} onChange={(e) => setForm({ ...form, agent: e.target.value })} /></div>
          <div><label className="label">Deal amount (PKR)</label><input className="input" type="number" min={0} value={form.amount || ''} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} /></div>
          <div><label className="label">Token paid (PKR)</label><input className="input" type="number" min={0} value={form.token || ''} onChange={(e) => setForm({ ...form, token: Number(e.target.value) })} /></div>
          <div><label className="label">Commission %</label><input className="input" type="number" min={0} step={0.5} value={form.commissionRate} onChange={(e) => setForm({ ...form, commissionRate: Number(e.target.value) })} /></div>
        </div>
        <button className="btn-primary mt-3" onClick={add}>Add deal</button>
      </div>
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Deal pipeline</h2>
        <div className="mt-3 grid gap-2">
          {deals.map((d) => (
            <div key={d.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f8ede5] px-3 py-2">
              <div>
                <p className="text-sm font-bold">{d.property} — {d.buyer}</p>
                <p className="text-xs text-slate-500">{fullMoney(d.amount)} · Token {money(d.token)} · Commission {d.commissionRate}% = {money(commission(d))} · Agent {d.agent}</p>
              </div>
              <div className="flex items-center gap-1">
                <select className="input w-auto py-1 text-xs" value={d.stage} onChange={(e) => setDeals(deals.map((x) => x.id === d.id ? { ...x, stage: e.target.value as DealStage } : x))}>
                  {STAGES.map((s) => <option key={s}>{s}</option>)}
                </select>
                <a className="btn-soft px-2 py-1 text-xs" target="_blank" rel="noreferrer" href={waLink(d.phone, `Assalamualaikum ${d.buyer}, update on ${d.property}: deal stage is now ${d.stage}. Amount ${fullMoney(d.amount)}.`)}>Update</a>
                <button className="btn-soft px-2 py-1 text-xs" onClick={() => setDeals(deals.filter((x) => x.id !== d.id))}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
