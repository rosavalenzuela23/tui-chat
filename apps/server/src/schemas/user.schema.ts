import z from 'zod';

export const UserSchema = z.object({
  id: z.uuidv4(),
  username: z.string().nonempty().min(4).max(24),
});
