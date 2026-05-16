import User from '@packages/shared/models/user.js';
import SocketService from '@shared/socket.service.js';
import UserService from '@shared/user.service.js';
import type { Socket } from 'socket.io-client';

import { MessageReceivedEvent } from './events/events.js';

export default class ChatModel {
  sendMessage(message: string, roomName: string) {
    this.socket.emit('room:message', {
      user: this.user,
      id: this.socket.id,
      data: { message, roomName },
    });
  }

  private socket: Socket;
  private userService: UserService;
  private user: User;

  constructor(private readonly observer: any) {
    this.socket = SocketService.getInstance().getSocket();
    this.userService = UserService.instance;

    (async () => {
      this.user = await this.userService.getUser();
    })();

    this.socket.on('room:message', (data: { message: string; sender: string }) => {
      console.log('a')
      this.observer.notify(
        new MessageReceivedEvent(data.message, {
          username: data.sender,
        }),
      );
    });
  }
}
