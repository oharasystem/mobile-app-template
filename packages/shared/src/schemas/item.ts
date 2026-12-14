import { z } from 'zod';

export const itemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(120),
  done: z.boolean(),
  createdAt: z.string().min(1),
});

export const createItemSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(120, 'Title is too long'),
});

export type Item = z.infer<typeof itemSchema>;
export type CreateItemInput = z.infer<typeof createItemSchema>;
