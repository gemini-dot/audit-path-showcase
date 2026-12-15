import { z } from 'zod'

export const familyContactSchema = z.object({
  recipient: z.enum(['gemini', 'roshni', 'hayden']),
  name: z.string().trim().min(1).max(100).regex(/^[^\r\n]+$/),
  email: z.string().trim().max(254).email().transform(value => value.toLowerCase()),
  subject: z.string().trim().min(1).max(160).regex(/^[^\r\n]+$/),
  message: z.string().trim().min(1).max(5000),
  website: z.literal(''),
  token: z.string().min(1).max(1000),
}).strict()

export type FamilyContact = z.infer<typeof familyContactSchema>