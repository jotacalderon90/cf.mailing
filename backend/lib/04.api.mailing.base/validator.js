import { z } from 'zod';

export default {
  total: z.object({
    to: z.string().trim().optional(),
  }),

  collection: z.object({
    skip: z.coerce.number(),
    sort_field: z.string().trim().toLowerCase().optional(),
    sort_type: z.coerce.number().optional(),
    to: z.string().trim().optional(),
  }),
};
