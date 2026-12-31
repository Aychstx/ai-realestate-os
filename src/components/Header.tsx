import type { Tab } from '../lib/types';

const TABS: Tab[] = ['Overview', 'Properties', 'Leads', 'Visits', 'Deals', 'Agents', 'Analytics', 'WhatsApp'];

export default function Header({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return (
    <header className="bg-[#172333] text-white shadow-lg">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#e8cfc0] uppercase">Big system · One platform for the whole agency</p>
            <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">AI Real Estate Operating System</h1>
            <p className="mt-1 text-sm text-[#e8cfc0]">by Ayesha Qaisar — Professional Web Developer, Researcher and Mentor</p>
            <p className="mt-2 max-w-2xl text-sm text-white/80">Properties, leads, site visits, deals, agents, analytics and WhatsApp — run your entire property business from one fast, installable dashboard.</p>
          </div>
          <a className="btn-soft shrink-0" href="mailto:aychstx@gmail.com">Order custom version</a>
        </div>
        <nav className="mt-5 flex flex-wrap gap-2" aria-label="Real estate modules">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === t ? 'bg-[#e8cfc0] text-[#172333]' : 'bg-white/10 text-white hover:bg-white/20'}`}>{t}</button>
          ))}
        </nav>
      </div>
    </header>
  );
}
