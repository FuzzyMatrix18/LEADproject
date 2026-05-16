export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Lost'; // [cite: 48, 49, 50, 52, 53]
export type LeadSource = 'Website' | 'Instagram' | 'Referral'; // [cite: 55, 56, 57, 59]

export interface ILead {
  name: string; // [cite: 46]
  email: string; // [cite: 47]
  status: LeadStatus; // [cite: 48]
  source: LeadSource; // [cite: 55]
  createdAt: Date; // [cite: 60]
}