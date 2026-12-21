import { z } from 'zod';

export default {
  create: z.object({
    hash: z.string().endsWith('.png'),
  }),
  collection: z.object({
    hash: z.string(),
  }),
};
