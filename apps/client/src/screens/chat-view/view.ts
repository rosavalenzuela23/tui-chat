import { ui } from '@rezi-ui/core';

import { MessageReceivedEvent } from './events/MessagesEvents.js';

type Message = {
  id: string;
  author: string;
  text: string;
  timestamp: string;
};

// const MOCK_MESSAGES: Message[] = Array.from({ length: 10 }, (_, i) => ({
//   id: `msg-${i}`,
//   author: i % 3 === 0 ? 'Alice' : i % 3 === 1 ? 'Bob' : 'You',
//   text: `Message #${i + 1}: ${'lorem ipsum dolor sit amet '.repeat((i % 3) + 1).trim()}`,
//   timestamp: `12:${String(i % 60).padStart(2, '0')}`,
// }));

export default class ChatView {
  constructor(private actions: any) {}

  notify(event: any) {
    this.actions.updateMessages(event);
  }

  getView({ currentPage, state }) {
    return ui.page({
      body: ui.panel('', [
        ui.row({ gap: 1, align: 'center' }, [
          ui.button({
            id: 'back-button',
            label: '<- Menu',
            onPress: this.actions.goToMenu.bind(this.actions),
          }),
          ui.text(`Chat Room: ${state.roomName}`, { variant: 'heading' }),
        ]),
        ui.virtualList<Message>({
          id: 'messages-list',
          items: state.messages,
          itemHeight: 3,
          flex: 1,
          renderItem: (msg, _index, _focused) =>
            ui.box({ px: 1 }, [
              ui.row({}, [
                ui.text(`[${msg.timestamp}] `, { variant: 'caption' }),
                ui.text(`${msg.author}: `, { variant: 'label' }),
                ui.text(msg.message),
              ]),
            ]),
        }),
        ui.row({ gap: 1 }, [
          ui.input({
            id: 'message-input',
            placeholder: 'Type your message here...',
            value: state.input,
            onInput: (value) => this.actions.updateInput(value),
          }),
          ui.spacer({
            size: 1,
            flex: 1,
          }),
          ui.button({
            id: 'send-button',
            label: 'Send',
            onPress: () => this.actions.sendMessage(state.input),
          }),
        ]),
      ]),
    });
  }
}
