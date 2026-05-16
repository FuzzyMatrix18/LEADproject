import { z } from 'zod';

export const createLeadSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Name is mandatory' }).min(2, 'Name must be at least 2 characters'),
    email: z.string({ required_error: 'Email is mandatory' }).email('Invalid email address'),
    status: z.enum(['New', 'Contacted', 'Qualified', 'Lost'], {
      errorMap: () => ({ message: 'Invalid status value provided' })
    }),
    source: z.enum(['Website', 'Instagram', 'Referral'], {
      errorMap: () => ({ message: 'Invalid source origin value' })
    }),
  }),
});