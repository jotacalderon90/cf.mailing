import { z } from 'zod';

export default {
  read: z.object({
    id: z.string().trim(),
  }),

  delete: z.object({
    id: z.string().trim(),
  }),
};
