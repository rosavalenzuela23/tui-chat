import type Logger from '@packages/shared/utils/logger.js';

import ChatController from '../room/controller.js';
import MenuModel from './model.js';
import MenuView from './view.js';

export default class MenuController {
  show() {
    this.menuView.show();
  }

  createRoom(roomName: string) {
    this.menuModel.createRoom(roomName);
  }

  joinRoom(roomName: string) {
    this.menuModel.joinRoom(roomName);
  }

  showRoom(roomName: string) {
    this.menuView.close();
    this.chatController.show(roomName);
  }

  private menuView!: MenuView;
  private chatController!: ChatController;
  private menuModel!: MenuModel;

  constructor(private readonly logger: Logger) {
    this.menuView = new MenuView(this, logger);
    this.menuModel = new MenuModel(this.menuView);
    this.chatController = new ChatController();
  }
}
