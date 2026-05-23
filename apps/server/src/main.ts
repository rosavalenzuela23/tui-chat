import { createServer } from 'node:http';

import Logger from '@packages/shared/utils/logger.js';
import express from 'express';
import { Server } from 'socket.io';

import Room from './models/room.js';
import User from './models/user-with-socket.js';
import { CreateRoomEventSchema } from './schemas/create-room.schema.js';
import { SendMessageEventSchema } from './schemas/send-message.schema.js';

const app = express();
const server = createServer(app);
const io = new Server(server);
const logger = new Logger('SERVER');

const rooms = new Map<string, Room>();

io.on('connection', (socket) => {
  logger.log(`A user connected with id: ${socket.id}`);

  const user = new User(socket, socket.id, socket.handshake.auth.username);

  socket.on('room:create', (data) => {
    const parsedEvent = CreateRoomEventSchema.parse(data);

    if (rooms.get(parsedEvent.data.name)) {
      socket.emit('room:error:name-already-occupied');
      return;
    }

    const room = new Room(parsedEvent.data.name);
    room.addUser(user);
    rooms.set(room.name, room);

    logger.log(`Room ${room.name} was created`);

    socket.emit('room:created', {
      id: room.id,
      name: parsedEvent.data.name,
      message: `Room ${parsedEvent.data.name} was created`,
    });
  });

  socket.on('room:join', (data) => {
    const room = rooms.get(data.name);

    if (!room) {
      socket.emit('room:error:not-found');
      return;
    }

    room.addUser(user);

    socket.emit('room:joined', {
      name: room.name,
      id: room.id,
    });
  });

  socket.on('room:message', (data) => {
    const parsedEvent = SendMessageEventSchema.parse(data);

    const room = rooms.get(parsedEvent.data.roomName);

    if (!room) {
      socket.emit('room:error:not-found');
      return;
    }

    logger.log(`Message sent to room ${room.name} by user ${user.username}`);
    room.sendMessage(data);
  });

  socket.on('disconnect', () => {
    logger.log(`User disconnected with id: ${socket.id}`);

    rooms.forEach((room) => {
      room.removeUser(user.id);
    });
  });
});

server.listen(3000, '0.0.0.0', () => {
  logger.log(`Listening on port 3000`);
});
