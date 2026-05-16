import { z } from 'zod';

import { EventEmitted } from './event-schema.js';

export const SendMessageDataSchema = z.object({
  roomName: z.string().min(3),
  message: z.string().min(1).max(500),
});

export const SendMessageEventSchema = EventEmitted(SendMessageDataSchema);
