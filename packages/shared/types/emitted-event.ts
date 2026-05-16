import type User from '../models/user.js';

export type EmittedEvent<T> = {
  user: User;
  data: T;
};
