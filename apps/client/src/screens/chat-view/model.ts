import SocketService from '@shared/socket.service.js';
import UserService from '@shared/user.service.js';
import type { Socket } from 'socket.io-client';

export default class ChatModel {
  async sendMessage(text: string) {
    this.socket.emit('room:message', {
      user: await this.userService.getUser(),
      data: {
        roomName: this.roomName,
        message: text,
      },
    });
  }

  private readonly socket: Socket;
  private userService: UserService;
  private roomName: string;
  private readonly observer: any;
  private messages: any[] = [];

  constructor(observer: any, roomName: string) {
    this.socket = SocketService.getInstance().getSocket();
    this.userService = UserService.instance;
    this.roomName = roomName;
    this.observer = observer;

    this.socket.on('room:message', (data) => {
      this.messages.push(data);
      this.observer.notify(this.messages);
    });
  }
}
