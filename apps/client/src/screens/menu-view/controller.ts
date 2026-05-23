import { exec } from 'node:child_process';

import type Logger from '@packages/shared/utils/logger.js';

import ChatController from '../chat-view/controller.js';
import MenuModel from './model.js';
import MenuView from './view.js';

type MenuState = {
  roomName: string;
};

export default class MenuController {
  exitApp() {
    process.exit(0);
  }

  async createRoom(roomName: string) {
    await this.model.createRoom(roomName);
  }

  joinRoom(roomName: string) {
    this.model.joinRoom(roomName);
  }

  showJoinRoomMenu() {
    this.update((state) => ({ ...state, page: 'menu:join-room' }));
  }

  updateInput(value: string) {
    this.update((state) => ({ ...state, menuView: { ...state.menuView, roomName: value } }));
  }

  showCreateRoomMenu() {
    this.update((state) => ({ ...state, page: 'menu:create-room' }));
  }

  showMainMenu() {
    this.update((state) => ({ ...state, page: 'menu:main' }));
  }

  showChatPage(event: { message: string; room: { id: string; name: string } }) {
    this.update((state) => ({
      ...state,
      page: 'chat:main',
      chatView: { ...state.chatView, roomName: event.room.name },
    }));
  }

  show(state) {
    return this.view.getView({ state: state.menuView, currentPage: state.page });
  }

  private model: MenuModel;
  private view: MenuView;
  private readonly chatController: ChatController;

  constructor(private readonly update: (fn: (state: MenuState) => MenuState) => void) {
    this.view = new MenuView(this);
    this.model = new MenuModel(this.view);
    this.chatController = new ChatController(this.update.bind(this.update));
  }
}
