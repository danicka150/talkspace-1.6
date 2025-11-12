const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static('public'));

let messages = [];
let users = {};

io.on('connection', (socket) => {
  console.log('User connected');
  
  socket.emit('messages', messages);
  
  socket.on('join', (username) => {
    users[socket.id] = username;
    io.emit('userJoin', username);
  });
  
  socket.on('message', (text) => {
    const message = {
      user: users[socket.id],
      text: text,
      time: new Date().toLocaleTimeString()
    };
    messages.push(message);
    io.emit('message', message);
  });
  
  socket.on('disconnect', () => {
    delete users[socket.id];
  });
});

server.listen(3000, () => {
  console.log('Server started on port 3000');
});