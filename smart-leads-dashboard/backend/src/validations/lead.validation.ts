// server/src/validations/lead.validation.ts
import { z } from 'zod';
import { LeadStatus, LeadSource } from '../constants/leads.js';

export const createLeadSchema = z.object({
  body: z.object({
    name: z.string({ required_error: "Name is required" }).min(2).max(50),
    email: z.string({ required_error: "Email is required" }).email("Invalid email format"),
    status: z.nativeEnum(LeadStatus).optional(),
    source: z.nativeEnum(LeadSource, { required_error: "Valid source is required" }),
  })
});

export const updateLeadSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(50).optional(),
    email: z.string().email().optional(),
    status: z.nativeEnum(LeadStatus).optional(),
    source: z.nativeEnum(LeadSource).optional(),
  })
});