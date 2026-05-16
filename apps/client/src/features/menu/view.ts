import Logger from '@packages/shared/utils/logger.js';
import { readlineService as rl } from '@shared/readLiner.service.js';

import type MenuController from './controller.js';
import { RoomCreatedEvent, RoomJoinedEvent } from './events/events.js';

const enum OPERATIONS {
  CREATE_ROOM = 'create-room',
  JOIN_ROOM = 'join-room',
  EXIT = 'exit',
  INVALID = 'invalid',
}

const EOL = crypto.randomUUID();

export default class MenuView {
  private async renderMenu(): Promise<OPERATIONS | typeof EOL> {
    this.logger.log('1. Create room');
    this.logger.log('2. Join room');
    this.logger.log('3. Exit');
    const op = await rl.question('Enter option: ');

    switch (op) {
      case '1':
        return OPERATIONS.CREATE_ROOM;
      case '2':
        return OPERATIONS.JOIN_ROOM;
      case '3':
        return OPERATIONS.EXIT;
      case '\n':
      case EOL:
        return EOL;
      default:
        this.logger.error('Please, select a valid option');
        return OPERATIONS.INVALID;
    }
  }

  async handleCreateRoom() {
    const roomName = await rl.question('Enter room name: ');
    this.controller.createRoom(roomName);
  }

  async handleJoinRoom(roomName?: string) {
    if (!roomName) {
      roomName = await rl.question('Enter room name: ');
    }
    this.controller.joinRoom(roomName);
  }

  close() {
    this.running = false;
    rl.write('\n');
    console.clear();
  }

  async show() {
    this.running = true;
    while (this.running) {
      const operation = await this.renderMenu();
      switch (operation) {
        case OPERATIONS.CREATE_ROOM:
          await this.handleCreateRoom();
          break;
        case OPERATIONS.JOIN_ROOM:
          await this.handleJoinRoom();
          break;
        case OPERATIONS.EXIT:
          this.running = false;
          break;
      }
    }

    if (this.pendingTransition) {
      const transition = this.pendingTransition;
      this.pendingTransition = null;
      transition();
    }
  }

  notify(event: any) {
    if (event instanceof RoomCreatedEvent) {
      this.logger.log(event.message);
      this.running = false;
      this.pendingTransition = () => this.handleJoinRoom(event.room.name);
    }

    if (event instanceof RoomJoinedEvent) {
      this.running = false;
      this.pendingTransition = () => this.controller.showRoom(event.room.name);
    }
  }

  private running: boolean = false;
  private pendingTransition: (() => void) | null = null;

  constructor(
    private controller: MenuController,
    private logger: Logger,
  ) {}
}
