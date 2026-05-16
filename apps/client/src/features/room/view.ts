import readline from 'node:readline';

import { readlineService as rl } from '@shared/readLiner.service.js';

import type ChatController from './controller.js';
import { MessageReceivedEvent } from './events/events.js';

export default class ChatView {
  async show(roomName: string) {
    this.roomName = roomName;
    this.running = true;
    while (this.running) {
      await this.handleSendMessage();
    }
  }

  async handleSendMessage() {
    const message = await rl.question('=> ');
    this.controller.sendMessage(message, this.roomName);
  }

  async handleMessageReceived(event: MessageReceivedEvent) {
    readline.clearLine(process.stdout, -1);
    readline.cursorTo(process.stdout, 0);
    process.stdout.write(`${event.sender.username}: ${event.message}\n`);
    process.stdout.write('=> ');
  }

  notify(event: any) {
    if (event instanceof MessageReceivedEvent) this.handleMessageReceived(event);
  }

  private running: boolean = false;
  private roomName: string = '';

  constructor(private readonly controller: ChatController) {}
}
