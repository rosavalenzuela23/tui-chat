import { z } from 'zod';

import { EventEmitted } from './event-schema.js';

export const CreateRoomDataSchema = z.object({
  name: z.string(),
});

export const CreateRoomEventSchema = EventEmitted(CreateRoomDataSchema);
