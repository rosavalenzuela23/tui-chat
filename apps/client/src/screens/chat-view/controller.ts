import ChatModel from './model.js';
import ChatView from './view.js';

export default class ChatController {
  show(state) {
    return this.view.getView({ state: state.chatView, currentPage: state.page });
  }

  goToMenu() {
    this.update((state) => ({ ...state, page: 'menu:main' }));
  }

  updateInput(value: string) {
    this.update((state) => ({ ...state, chatView: { ...state.chatView, input: value } }));
  }

  updateMessages(messages: any[]) {
    this.update((state) => ({ ...state, chatView: { ...state.chatView, messages } }));
  }

  async sendMessage(text: string) {
    await this.model.sendMessage(text);
  }

  private view: ChatView;
  private model: ChatModel;

  constructor(private readonly update: (fn: (state: any) => any) => void) {
    this.view = new ChatView(this);
    this.model = new ChatModel(this.view, "rosita");
  }
}
