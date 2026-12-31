export type Tab = 'Overview' | 'Properties' | 'Leads' | 'Visits' | 'Deals' | 'Agents' | 'Analytics' | 'WhatsApp';
export type PropertyType = 'House' | 'Flat' | 'Plot' | 'Commercial';
export type PropertyStatus = 'Available' | 'Reserved' | 'Sold' | 'Rented';
export interface Property { id: string; title: string; type: PropertyType; city: string; area: string; size: string; beds: number; price: number; status: PropertyStatus; agent: string; featured: boolean; }
export type LeadStage = 'New Lead' | 'Contacted' | 'Visit Scheduled' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
export interface Lead { id: string; name: string; phone: string; interest: string; budget: number; area: string; stage: LeadStage; source: string; agent: string; followUp: string; }
export type VisitStatus = 'Scheduled' | 'Completed' | 'Cancelled';
export interface Visit { id: string; lead: string; phone: string; property: string; agent: string; date: string; time: string; status: VisitStatus; }
export type DealStage = 'Offer' | 'Token Paid' | 'Agreement' | 'Registry' | 'Completed' | 'Cancelled';
export interface Deal { id: string; property: string; buyer: string; phone: string; agent: string; amount: number; token: number; commissionRate: number; stage: DealStage; }
export interface Agent { id: string; name: string; phone: string; area: string; active: boolean; target: number; }
export interface MessageLog { id: string; to: string; template: string; at: string; }
