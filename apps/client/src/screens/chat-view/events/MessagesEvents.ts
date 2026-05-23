export class MessageReceivedEvent {
  constructor(
    public message: string,
    public autor: string,
    public timestamp: string,
  ) {}
}
