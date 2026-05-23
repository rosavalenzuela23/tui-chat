import { exec } from 'node:child_process';

import { io, Socket } from 'socket.io-client';

import UserService from './user.service.js';

export default class SocketService {
  private static instance: SocketService | null = null;
  private socket: Socket;

  static getInstance(url: string = 'http://localhost:3000') {
    if (SocketService.instance) return SocketService.instance;
    SocketService.instance = new SocketService(url);
    return SocketService.instance;
  }

  getSocket(): Socket {
    return this.socket;
  }

  constructor(private readonly url: string) {
    const user = UserService.instance.getUser();

    this.socket = io(this.url, {
      autoConnect: true,
      transports: ['websocket'],
      auth: {
        username: "rosita",
        id: 'user-id-placeholder',
      },
    });

    this.socket.on('disconnect', () => {
      exec(
        'notify-send "Connection Lost" "You have been disconnected from the server."',
        (error, stdout, stderr) => {},
      );
    });
  }
}
