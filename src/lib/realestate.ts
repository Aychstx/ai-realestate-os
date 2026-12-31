import type { Deal, Lead, LeadStage } from './types';

export const money = (n: number) =>
  n >= 10000000 ? `PKR ${(n / 10000000).toFixed(2)} Cr` : n >= 100000 ? `PKR ${(n / 100000).toFixed(1)} Lac` : `PKR ${n.toLocaleString()}`;

export const fullMoney = (n: number) => `PKR ${n.toLocaleString()}`;

const stageWeight: Record<LeadStage, number> = {
  'New Lead': 10, Contacted: 25, 'Visit Scheduled': 45, Negotiation: 70, 'Closed Won': 95, 'Closed Lost': 0,
};

/** AI-style lead score: stage + budget size + follow-up urgency, capped at 98%. */
export const leadScore = (lead: Lead) => {
  const budgetPoints = Math.min(20, Math.round(lead.budget / 2500000));
  const urgency = lead.followUp === 'Today' ? 8 : lead.followUp === 'Tomorrow' ? 4 : 0;
  return Math.min(98, stageWeight[lead.stage] + budgetPoints + urgency);
};

export const commission = (deal: Deal) => Math.round((deal.amount * deal.commissionRate) / 100);

export const waLink = (phone: string, text: string) =>
  `https://wa.me/${phone.replace(/\D/g, '').replace(/^0/, '92')}?text=${encodeURIComponent(text)}`;

export const uid = () => Math.random().toString(36).slice(2, 9);
