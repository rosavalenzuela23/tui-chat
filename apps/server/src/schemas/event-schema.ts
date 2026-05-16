import z from 'zod';

import { UserSchema } from './user.schema.js';

export const EventEmitted = <T extends z.ZodTypeAny>(dataSchema: T) => {
  return z.object({
    user: UserSchema,
    data: dataSchema,
  });
};
