import User from './user-with-socket.js';

export default class Room {
  public users: User[] = [];
  public readonly id: string;

  addUser(user: User): void {
    this.users.push(user);
  }

  removeUser(userId: string): void {
    this.users = this.users.filter((user) => user.id !== userId);
  }

  sendMessage(completeMessage: any) {
    for (const user of this.users) {
      if (user.id === completeMessage.id) continue;
      user.socket.emit('room:message', {
        sender: completeMessage.user.username,
        message: completeMessage.data.message,
      });
    }
  }

  constructor(public readonly name: string) {
    this.id = crypto.randomUUID();
  }
}
