import { useState } from 'react';
import type { Lead, MessageLog, Property } from '../lib/types';
import { money, uid, waLink } from '../lib/realestate';

const TEMPLATES = ['New listing alert', 'Visit reminder', 'Price update', 'Deal congratulations', 'Thank you'] as const;

export default function WhatsAppPanel({ leads, properties, log, setLog }: { leads: Lead[]; properties: Property[]; log: MessageLog[]; setLog: (l: MessageLog[]) => void }) {
  const [template, setTemplate] = useState<(typeof TEMPLATES)[number]>('New listing alert');
  const [leadId, setLeadId] = useState(leads[0]?.id ?? '');
  const [propertyId, setPropertyId] = useState(properties[0]?.id ?? '');
  const lead = leads.find((l) => l.id === leadId) ?? leads[0];
  const property = properties.find((p) => p.id === propertyId) ?? properties[0];

  const message = !lead || !property ? '' : {
    'New listing alert': `Assalamualaikum ${lead.name}, new listing matching your search: ${property.title}, ${property.area}, ${property.city} — ${money(property.price)}. Shall I schedule your visit?`,
    'Visit reminder': `Assalamualaikum ${lead.name}, reminder for your visit to ${property.title}, ${property.area}. Please confirm your time.`,
    'Price update': `Assalamualaikum ${lead.name}, price update: ${property.title}, ${property.area} is now ${money(property.price)}. Interested in a visit?`,
    'Deal congratulations': `Assalamualaikum ${lead.name}, congratulations on ${property.title}, ${property.area}. Next step is agreement and registry — I will guide you through everything.`,
    'Thank you': `Assalamualaikum ${lead.name}, thank you for trusting us with your property search. Referrals are always welcome.`,
  }[template];

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">WhatsApp centre</h2>
        <p className="text-xs text-slate-500">Personalised templates open in WhatsApp with one tap. This demo does not claim a live WhatsApp API — the custom full-stack version connects the official WhatsApp Business API.</p>
        <div className="mt-3 grid gap-3">
          <div><label className="label">Template</label>
            <div className="flex flex-wrap gap-1">{TEMPLATES.map((t) => <button key={t} onClick={() => setTemplate(t)} className={`rounded-full px-3 py-1 text-xs font-bold ${template === t ? 'bg-[#172333] text-white' : 'bg-[#e8cfc0] text-[#172333]'}`}>{t}</button>)}</div>
          </div>
          <div><label className="label">Client</label><select className="input" value={lead?.id ?? ''} onChange={(e) => setLeadId(e.target.value)}>{leads.map((l) => <option key={l.id} value={l.id}>{l.name} — {l.interest}</option>)}</select></div>
          <div><label className="label">Property</label><select className="input" value={property?.id ?? ''} onChange={(e) => setPropertyId(e.target.value)}>{properties.map((p) => <option key={p.id} value={p.id}>{p.title}, {p.area} — {money(p.price)}</option>)}</select></div>
          <div><label className="label">Preview</label><p className="rounded-xl bg-[#f8ede5] p-3 text-sm">{message || 'Add a lead and a property first.'}</p></div>
          {lead && message && (
            <a className="btn-primary text-center" target="_blank" rel="noreferrer" href={waLink(lead.phone, message)}
              onClick={() => setLog([{ id: uid(), to: lead.name, template, at: new Date().toLocaleString() }, ...log])}>
              Send on WhatsApp to {lead.name}
            </a>
          )}
        </div>
      </div>
      <div className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Message log</h2>
        <div className="mt-3 grid gap-2">
          {log.map((m) => (
            <div key={m.id} className="rounded-xl bg-[#f8ede5] px-3 py-2 text-sm"><span className="font-bold">{m.template}</span> to {m.to}<span className="block text-xs text-slate-500">{m.at}</span></div>
          ))}
          {log.length === 0 && <p className="text-sm text-slate-500">No messages sent from this dashboard yet.</p>}
        </div>
      </div>
    </section>
  );
}
