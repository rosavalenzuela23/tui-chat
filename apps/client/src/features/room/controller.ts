import ChatModel from './model.js';
import ChatView from './view.js';

export default class ChatController {
  async show(roomName: string) {
    await this.chatView.show(roomName);
  }

  sendMessage(message: string, roomName: string) {
    this.chatModel.sendMessage(message, roomName);
  }

  private readonly chatView: ChatView;
  private readonly chatModel: ChatModel;

  constructor() {
    this.chatView = new ChatView(this);
    this.chatModel = new ChatModel(this.chatView);
  }
}
