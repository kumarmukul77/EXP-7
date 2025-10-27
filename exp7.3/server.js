// /server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

const PORT = 4000;

// NEW: Store users { socketId: name }
const users = {};

// Helper function to get all online users
function getOnlineUsers() {
  return Object.values(users);
}

io.on('connection', (socket) => {
  console.log(`A user connected: ${socket.id}`);

  // NEW: Handle user joining
  socket.on('join_chat', (name) => {
    users[socket.id] = name;
    console.log(`${name} joined.`);

    // Broadcast to all *other* users that this user joined
    socket.broadcast.emit('user_joined', name);

    // Send the updated user list to ALL users
    io.emit('update_user_list', getOnlineUsers());
  });

  // UPDATED: Handle sending messages
  socket.on('send_message', (data) => {
    // Get the name of the sender from our users object
    const name = users[socket.id];
    if (name) {
      // Broadcast the message with name and sender's ID
      io.emit('receive_message', {
        id: socket.id, // NEW: Send sender's ID
        name: name,
        message: data.message,
      });
    }
  });

  // NEW: Handle typing events
  socket.on('typing', () => {
    const name = users[socket.id];
    if (name) {
      socket.broadcast.emit('user_typing', name);
    }
  });

  // NEW: Handle stop typing events
  socket.on('stop_typing', () => {
    socket.broadcast.emit('user_stopped_typing', users[socket.id]);
  });

  // UPDATED: Handle user disconnecting
  socket.on('disconnect', () => {
    const name = users[socket.id];
    if (name) {
      console.log(`${name} disconnected.`);
      delete users[socket.id];

      // Broadcast to all users that this user left
      io.emit('user_left', name);

      // Send the updated user list to ALL users
      io.emit('update_user_list', getOnlineUsers());
    }
  });
});

server.listen(PORT, () => {
  console.log(`Chat server is running on port ${PORT}`);
});