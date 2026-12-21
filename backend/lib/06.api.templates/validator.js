import { z } from 'zod';

export default {
  collection: z.object({}),

  metadata: z.object({
    name: z.string(),
  }),

  render: z
    .object({
      name: z.string(),
    })
    .passthrough(),
};
