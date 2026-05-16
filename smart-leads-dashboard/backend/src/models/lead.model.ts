// server/src/models/lead.model.ts
import { Schema, model, type Document } from 'mongoose';
import { LeadStatus, LeadSource } from '../constants/leads.js';

export interface ILead extends Document {
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    status: { type: String, enum: Object.values(LeadStatus), default: LeadStatus.NEW },
    source: { type: String, enum: Object.values(LeadSource), required: true },
  },
  { timestamps: true }
);

// Add index for highly performant text-based lookups
LeadSchema.index({ name: 'text', email: 'text' });

export default model<ILead>('Lead', LeadSchema);