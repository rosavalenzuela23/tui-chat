import { io, Socket } from 'socket.io-client';

export default class SocketService {
  private static instance: SocketService | null = null;
  private socket: Socket;

  static getInstance(url: string = 'http://localhost:3000') {
    if (SocketService.instance) return SocketService.instance;
    SocketService.instance = new SocketService(url);
    return SocketService.instance;
  }

  getSocket(): Socket {
    return this.socket;
  }

  constructor(private readonly url: string) {
    this.socket = io(this.url, {
      autoConnect: true,
      transports: ['websocket'],
    });

    this.socket.on('disconnect', () => {
      process.exit(0);
    });
  }
}
