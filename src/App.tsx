import { useState } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import OverviewPanel from './components/OverviewPanel';
import PropertiesPanel from './components/PropertiesPanel';
import LeadsPanel from './components/LeadsPanel';
import VisitsPanel from './components/VisitsPanel';
import DealsPanel from './components/DealsPanel';
import AgentsPanel from './components/AgentsPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import WhatsAppPanel from './components/WhatsAppPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedAgents, seedDeals, seedLeads, seedProperties, seedVisits } from './lib/data';
import { commission, money } from './lib/realestate';
import type { Agent, Deal, Lead, MessageLog, Property, Tab, Visit } from './lib/types';

export default function App() {
  const [tab, setTab] = useState<Tab>('Overview');
  const [properties, setProperties] = useLocalStorage<Property[]>('realestate-os-properties', seedProperties);
  const [leads, setLeads] = useLocalStorage<Lead[]>('realestate-os-leads', seedLeads);
  const [visits, setVisits] = useLocalStorage<Visit[]>('realestate-os-visits', seedVisits);
  const [deals, setDeals] = useLocalStorage<Deal[]>('realestate-os-deals', seedDeals);
  const [agents, setAgents] = useLocalStorage<Agent[]>('realestate-os-agents', seedAgents);
  const [log, setLog] = useLocalStorage<MessageLog[]>('realestate-os-messages', []);

  const inventory = properties.filter((p) => p.status === 'Available').reduce((s, p) => s + p.price, 0);
  const pipeline = leads.filter((l) => l.stage !== 'Closed Won' && l.stage !== 'Closed Lost').reduce((s, l) => s + l.budget, 0);
  const expectedCommission = deals.filter((d) => d.stage !== 'Cancelled').reduce((s, d) => s + commission(d), 0);
  const stats = [
    { label: 'Available inventory', value: money(inventory), hint: `${properties.filter((p) => p.status === 'Available').length} of ${properties.length} listings available` },
    { label: 'Lead pipeline', value: money(pipeline), hint: `${leads.length} leads being worked` },
    { label: 'Visits scheduled', value: String(visits.filter((v) => v.status === 'Scheduled').length), hint: `${agents.filter((a) => a.active).length} agents active today` },
    { label: 'Commission (all deals)', value: money(expectedCommission), hint: `${deals.filter((d) => d.stage === 'Completed').length} deals completed` },
  ];

  return (
    <div className="min-h-screen">
      <Header tab={tab} setTab={setTab} />
      <main className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6">
        <StatsBar stats={stats} />
        {tab === 'Overview' && <OverviewPanel properties={properties} leads={leads} visits={visits} deals={deals} />}
        {tab === 'Properties' && <PropertiesPanel properties={properties} setProperties={setProperties} />}
        {tab === 'Leads' && <LeadsPanel leads={leads} setLeads={setLeads} />}
        {tab === 'Visits' && <VisitsPanel visits={visits} setVisits={setVisits} properties={properties} />}
        {tab === 'Deals' && <DealsPanel deals={deals} setDeals={setDeals} />}
        {tab === 'Agents' && <AgentsPanel agents={agents} setAgents={setAgents} deals={deals} leads={leads} properties={properties} />}
        {tab === 'Analytics' && <AnalyticsPanel properties={properties} leads={leads} deals={deals} />}
        {tab === 'WhatsApp' && <WhatsAppPanel leads={leads} properties={properties} log={log} setLog={setLog} />}
        <footer className="card text-center text-sm text-slate-600">
          <p className="font-bold text-[#172333]">AI Real Estate Operating System — by Ayesha Qaisar</p>
          <p>Professional Web Developer, Researcher and Mentor · Full-stack custom version with agent logins, cloud database, property portal, online token payments and WhatsApp Business API.</p>
          <p>Sample data is clearly labelled for demo purposes. Order yours: <a className="font-bold text-[#172333] underline" href="mailto:aychstx@gmail.com">aychstx@gmail.com</a> · <a className="font-bold text-[#172333] underline" href="https://ayeshaqaisar.aychstx.workers.dev">ayeshaqaisar.aychstx.workers.dev</a></p>
        </footer>
      </main>
    </div>
  );
}
