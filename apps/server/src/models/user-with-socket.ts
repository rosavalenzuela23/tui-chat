import User from '@packages/shared/models/user.js';
import type { Socket } from 'socket.io';

export default class UserWithSocket extends User {
  constructor(
    public socket: Socket,
    id: string,
    username: string,
  ) {
    super(id, username);
  }
}
