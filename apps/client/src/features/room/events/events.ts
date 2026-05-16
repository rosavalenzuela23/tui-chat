export class MessageReceivedEvent {
  constructor(
    public readonly message: string,
    public readonly sender: {
      username: string;
    },
  ) {}
}
