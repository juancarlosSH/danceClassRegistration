import { z } from 'zod';

const dateRegex   = /^\d{4}-\d{2}-\d{2}$/;
const classesPaid = z.union([z.literal(12), z.literal(15)]);

function isValidDate(str: string): boolean {
  const d = new Date(str);
  return !isNaN(d.getTime()) && str === d.toISOString().slice(0, 10);
}

export const registerUserSchema = z.object({
  name:         z.string().min(2, 'name must be at least 2 characters'),
  password:     z.string().min(4, 'password must be at least 4 characters'),
  paid_at:      z.string().regex(dateRegex).refine(isValidDate, 'paid_at is not a real calendar date'),
  classes_paid: classesPaid.default(12),
});

export const updatePasswordSchema = z.object({
  password: z.string().min(4, 'password must be at least 4 characters'),
});

export const updatePaymentSchema = z.object({
  paid_at:      z.string().regex(dateRegex).refine(isValidDate, 'paid_at is not a real calendar date'),
  classes_paid: classesPaid,
});
