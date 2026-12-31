import type { Deal, Lead, Property, Visit } from '../lib/types';
import { leadScore, money, waLink } from '../lib/realestate';

export default function OverviewPanel({ properties, leads, visits, deals }: { properties: Property[]; leads: Lead[]; visits: Visit[]; deals: Deal[] }) {
  const hot = [...leads].filter((l) => l.stage !== 'Closed Won' && l.stage !== 'Closed Lost').sort((a, b) => leadScore(b) - leadScore(a)).slice(0, 4);
  const upcoming = visits.filter((v) => v.status === 'Scheduled');
  const featured = properties.filter((p) => p.featured && p.status === 'Available');
  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Hot leads — AI score</h2>
        <p className="mb-3 text-xs text-slate-500">Ranked by stage, budget and follow-up urgency. Sample data — replace with your own.</p>
        <div className="grid gap-2">
          {hot.map((l) => (
            <div key={l.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#f8ede5] px-3 py-2">
              <div><p className="text-sm font-bold">{l.name} — {l.interest}</p><p className="text-xs text-slate-500">{l.stage} · Budget {money(l.budget)} · {l.area}</p></div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-extrabold text-green-700">{leadScore(l)}%</span>
                <a className="btn-soft" target="_blank" rel="noreferrer" href={waLink(l.phone, `Assalamualaikum ${l.name}, regarding your interest in ${l.interest} in ${l.area} — I have matching options. Shall we schedule a visit?`)}>WhatsApp</a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Upcoming site visits</h2>
        <p className="mb-3 text-xs text-slate-500">{upcoming.length} scheduled · {deals.filter((d) => d.stage !== 'Completed' && d.stage !== 'Cancelled').length} deals in progress</p>
        <div className="grid gap-2">
          {upcoming.map((v) => (
            <div key={v.id} className="rounded-xl bg-[#f8ede5] px-3 py-2">
              <p className="text-sm font-bold">{v.lead} — {v.property}</p>
              <p className="text-xs text-slate-500">{v.date} at {v.time} · Agent {v.agent}</p>
            </div>
          ))}
          {upcoming.length === 0 && <p className="text-sm text-slate-500">No visits scheduled. Add one in the Visits tab.</p>}
        </div>
        <h3 className="mt-4 text-sm font-extrabold text-[#172333]">Featured available properties</h3>
        <div className="mt-2 grid gap-2">
          {featured.map((p) => (
            <div key={p.id} className="flex justify-between rounded-xl bg-[#f8ede5] px-3 py-2 text-sm">
              <span className="font-semibold">{p.title}, {p.area}</span><span className="font-extrabold text-[#172333]">{money(p.price)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
