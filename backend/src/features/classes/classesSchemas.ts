import { z } from 'zod';

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export function isValidDate(str: string): boolean {
  const d = new Date(str);
  return !isNaN(d.getTime()) && str === d.toISOString().slice(0, 10);
}

export const registerClassSchema = z.object({
  type:       z.enum(['Bachata', 'Salsa', 'Cumbia']),
  class_date: z.string().regex(dateRegex).refine(isValidDate, 'class_date is not a real calendar date'),
});

export const classIdParamSchema = z.object({
  id: z.coerce.number().int().positive('id must be a positive integer'),
});
