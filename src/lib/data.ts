import type { Agent, Deal, Lead, Property, Visit } from './types';

export const seedProperties: Property[] = [
  { id: 'p1', title: '10 Marla Designer House', type: 'House', city: 'Rawalpindi', area: 'Bahria Town Phase 8', size: '10 Marla', beds: 5, price: 48500000, status: 'Available', agent: 'Ayesha Qaisar', featured: true },
  { id: 'p2', title: '5 Marla Family House', type: 'House', city: 'Islamabad', area: 'DHA Phase 2', size: '5 Marla', beds: 3, price: 26500000, status: 'Reserved', agent: 'Ali Raza', featured: true },
  { id: 'p3', title: '2 Bed Luxury Flat', type: 'Flat', city: 'Islamabad', area: 'Gulberg Greens', size: '1,150 sq ft', beds: 2, price: 14200000, status: 'Available', agent: 'Fatima Noor', featured: false },
  { id: 'p4', title: '1 Kanal Corner Plot', type: 'Plot', city: 'Rawalpindi', area: 'DHA Phase 3', size: '1 Kanal', beds: 0, price: 39000000, status: 'Available', agent: 'Ali Raza', featured: true },
  { id: 'p5', title: 'Commercial Shop, Main Boulevard', type: 'Commercial', city: 'Rawalpindi', area: 'Saddar', size: '450 sq ft', beds: 0, price: 22000000, status: 'Sold', agent: 'Ayesha Qaisar', featured: false },
  { id: 'p6', title: '3 Bed Apartment for Rent', type: 'Flat', city: 'Islamabad', area: 'F-11', size: '1,600 sq ft', beds: 3, price: 145000, status: 'Rented', agent: 'Fatima Noor', featured: false },
];

export const seedLeads: Lead[] = [
  { id: 'l1', name: 'Ahmed Raza', phone: '0300 1234567', interest: '10 Marla house', budget: 45000000, area: 'Bahria Town', stage: 'Negotiation', source: 'WhatsApp', agent: 'Ayesha Qaisar', followUp: 'Today' },
  { id: 'l2', name: 'Maryam Aslam', phone: '0321 7654321', interest: '2 bed flat', budget: 14000000, area: 'Gulberg Greens', stage: 'Visit Scheduled', source: 'Instagram', agent: 'Fatima Noor', followUp: 'Today' },
  { id: 'l3', name: 'Usman Ali', phone: '0333 9876543', interest: '1 Kanal plot', budget: 38000000, area: 'DHA', stage: 'Contacted', source: 'Referral', agent: 'Ali Raza', followUp: 'Tomorrow' },
  { id: 'l4', name: 'Bilal Khan', phone: '0345 5550199', interest: 'Commercial shop', budget: 22000000, area: 'Saddar', stage: 'Closed Won', source: 'Walk-in', agent: 'Ayesha Qaisar', followUp: 'Done' },
  { id: 'l5', name: 'Hira Shahid', phone: '0301 2223344', interest: '5 Marla house', budget: 25000000, area: 'DHA Phase 2', stage: 'New Lead', source: 'Website', agent: 'Ali Raza', followUp: 'Today' },
];

export const seedVisits: Visit[] = [
  { id: 'v1', lead: 'Maryam Aslam', phone: '0321 7654321', property: '2 Bed Luxury Flat, Gulberg Greens', agent: 'Fatima Noor', date: '2027-01-02', time: '11:00', status: 'Scheduled' },
  { id: 'v2', lead: 'Ahmed Raza', phone: '0300 1234567', property: '10 Marla Designer House, Bahria Town', agent: 'Ayesha Qaisar', date: '2027-01-02', time: '15:00', status: 'Scheduled' },
  { id: 'v3', lead: 'Usman Ali', phone: '0333 9876543', property: '1 Kanal Corner Plot, DHA Phase 3', agent: 'Ali Raza', date: '2027-01-03', time: '12:00', status: 'Scheduled' },
];

export const seedDeals: Deal[] = [
  { id: 'd1', property: 'Commercial Shop, Saddar', buyer: 'Bilal Khan', phone: '0345 5550199', agent: 'Ayesha Qaisar', amount: 22000000, token: 2000000, commissionRate: 2, stage: 'Completed' },
  { id: 'd2', property: '10 Marla Designer House, Bahria Town', buyer: 'Ahmed Raza', phone: '0300 1234567', agent: 'Ayesha Qaisar', amount: 47000000, token: 1000000, commissionRate: 2, stage: 'Token Paid' },
  { id: 'd3', property: '5 Marla Family House, DHA Phase 2', buyer: 'Hira Shahid', phone: '0301 2223344', agent: 'Ali Raza', amount: 25800000, token: 0, commissionRate: 1.5, stage: 'Offer' },
];

export const seedAgents: Agent[] = [
  { id: 'a1', name: 'Ayesha Qaisar', phone: '0371 3581114', area: 'Bahria Town / Saddar', active: true, target: 100000000 },
  { id: 'a2', name: 'Ali Raza', phone: '0333 1112233', area: 'DHA', active: true, target: 60000000 },
  { id: 'a3', name: 'Fatima Noor', phone: '0322 4445566', area: 'Gulberg / F-11', active: true, target: 40000000 },
  { id: 'a4', name: 'Hamza Tariq', phone: '0300 7778899', area: 'PWD / Soan Garden', active: false, target: 30000000 },
];
