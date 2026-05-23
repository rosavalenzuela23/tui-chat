import { ui, when } from '@rezi-ui/core';

import { RoomCreatedEvent, RoomJoinedEvent, type ChatEvent } from './events/events.js';

export default class MenuView {
  constructor(private actions: any) {}

  notify(event: ChatEvent) {
    if (event instanceof RoomCreatedEvent || event instanceof RoomJoinedEvent) {
      this.actions.showChatPage(event);
    }
  }

  getView({ currentPage, state }) {
    return ui.page({
      body: ui.panel('', [
        ui.header({
          title: `Main Menu`,
        }),

        when(currentPage === 'menu:main', () =>
          ui.row(
            {
              gap: 2,
            },
            [
              ui.column(
                {
                  gap: 1,
                  align: 'start',
                  justify: 'start',
                },
                [
                  ui.button({
                    id: 'create-room1',
                    label: 'Create Room (C)',
                    onPress: this.actions.showCreateRoomMenu.bind(this.actions),
                  }),
                  ui.button({
                    id: 'join-room',
                    label: 'Join a Room (J)',
                    onPress: this.actions.showJoinRoomMenu.bind(this.actions),
                  }),
                  ui.button({
                    id: 'create-room2',
                    label: 'exit (Q)',
                    onPress: this.actions.exitApp.bind(this.actions),
                  }),
                ],
              ),
            ],
          ),
        ),

        when(currentPage === 'menu:create-room', () =>
          ui.row(
            {
              gap: 2,
            },
            [
              ui.column(
                {
                  gap: 1,
                  align: 'start',
                  justify: 'start',
                },
                [
                  ui.input({
                    id: 'room-name-input',
                    placeholder: 'Room Name',
                    value: state.roomName,
                    onInput: (value) => this.actions.updateInput(value),
                  }),
                  ui.button({
                    id: 'create-room-button',
                    label: 'Create Room',
                    onPress: () => this.actions.createRoom(state.roomName),
                  }),
                  ui.button({
                    id: 'back-button',
                    label: 'Back to Main Menu',
                    onPress: this.actions.showMainMenu.bind(this.actions),
                  }),
                ],
              ),
            ],
          ),
        ),

        when(currentPage === 'menu:join-room', () =>
          ui.row(
            {
              gap: 2,
            },
            [
              ui.column(
                {
                  gap: 1,
                  align: 'start',
                  justify: 'start',
                },
                [
                  ui.input({
                    id: 'join-room-input',
                    placeholder: 'Room Name',
                    value: state.roomName,
                    onInput: (value) => this.actions.updateInput(value),
                  }),
                  ui.button({
                    id: 'join-room-button',
                    label: 'Join Room',
                    onPress: () => this.actions.joinRoom(state.roomName),
                  }),
                  ui.button({
                    id: 'join-room-back-button',
                    label: 'Back to Main Menu',
                    onPress: this.actions.showMainMenu.bind(this.actions),
                  }),
                ],
              ),
            ],
          ),
        ),
      ]),
    });
  }
}
