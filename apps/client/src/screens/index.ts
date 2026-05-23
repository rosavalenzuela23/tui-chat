import ChatController from './chat-view/controller.js';
import MenuController from './menu-view/controller.js';

export default class Index {
  private readonly menuController: MenuController;
  private readonly chatController: ChatController;

  constructor(private readonly app) {
    this.menuController = new MenuController(app.update.bind(app));
    this.chatController = new ChatController(app.update.bind(app));
  }

  renderCurrentScreen(state) {
    switch (state.page) {
      case 'menu:main':
      case 'menu:create-room':
      case 'menu:join-room':
        return this.menuController.show(state);
      case 'chat:main':
        return this.chatController.show(state);
      default:
        return this.menuController.show(state);
    }
  }
}
