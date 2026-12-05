import { z } from 'zod';

export const SERVICE_INTERESTS = [
  'Mechanical & Pipeline Works',
  'Civil & Infrastructure Works',
  'Building Construction',
  'Logistics & Heavy Machinery Rental',
  'General Inquiry',
] as const;

export const createInquirySchema = z
  .object({
    name: z.string().trim().min(2, 'Name is too short').max(100, 'Name is too long'),
    email: z.string().trim().email('Invalid email address').max(254),
    phone: z
      .string()
      .trim()
      .regex(/^[+\d\s()-]{7,20}$/, 'Invalid phone number'),
    serviceInterest: z.enum(SERVICE_INTERESTS),
    message: z.string().trim().min(10, 'Message is too short').max(2000, 'Message is too long'),
  })
  .strict();

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
