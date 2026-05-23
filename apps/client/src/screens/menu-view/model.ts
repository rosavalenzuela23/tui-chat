import fs from 'fs/promises';

import User from '@packages/shared/models/user.js';
import Logger from '@packages/shared/utils/logger.js';
import SocketService from '@shared/socket.service.js';
import UserService from '@shared/user.service.js';
import type { Socket } from 'socket.io-client';

import { RoomCreatedEvent, RoomJoinedEvent } from './events/events.js';

export default class MenuModel {
  private socketService: Socket;
  private userService: UserService;
  private user: User;

  async createRoom(name: string) {
    this.socketService.emit('room:create', {
      user: this.user,
      data: { name },
    });
  }

  joinRoom(name: string) {
    this.socketService.emit('room:join', { name });
  }

  notify(message: any) {
    this.observer.notify(message);
  }

  constructor(private readonly observer: any) {
    this.userService = UserService.instance;

    const socket = (this.socketService = SocketService.getInstance().getSocket());

    socket.on('room:created', (data: { message: string; id: string; name: string }) => {
      this.notify(
        new RoomCreatedEvent(data.message, {
          id: data.id,
          name: data.name,
        }),
      );
    });

    socket.on('room:joined', (data) => {
      this.notify(new RoomJoinedEvent('', data));
    });
    socket.on('room:error:joined', (data) => {
      this.notify(data.message);
    });
    socket.on('room:error:name-already-occupied', (data) => {
      this.notify('The room name is already occupied');
    });

    (async () => {
      this.user = await this.userService.getUser();
    })();
  }
}
