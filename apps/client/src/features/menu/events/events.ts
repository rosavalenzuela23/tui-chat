export interface ChatEvent {
  readonly message: string;
}

export class RoomCreatedEvent implements ChatEvent {
  constructor(
    public readonly message: string,
    public readonly room: { id: string; name: string },
  ) {
    this.message = `Room ${room.id} was created`;
  }
}

export class RoomCreationErrorEvent implements ChatEvent {
  constructor(public readonly message: string) {}
}

export class RoomJoinedEvent implements ChatEvent {
  constructor(
    public readonly message: string,
    public readonly room: { id: string; name: string },
  ) {
    this.message = `Room ${room.id} was joined`;
  }
}
