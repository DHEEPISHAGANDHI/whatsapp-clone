require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const connectDB = require('./src/config/db');
const apiRoutes = require('./src/routes/api');
const Message = require('./src/models/Message');

// Connect to Database
connectDB();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', apiRoutes);

// Socket.IO configuration
const io = new Server(server, {
  cors: {
    origin: '*', // For development
    methods: ['GET', 'POST']
  }
});

// Map of userId to socketId
const connectedUsers = new Map();

io.on('connection', (socket) => {
  console.log(`Socket connected: ${socket.id}`);

  // User connects and identifies themselves
  socket.on('register', (userId) => {
    connectedUsers.set(userId, socket.id);
    console.log(`User ${userId} registered with socket ${socket.id}`);
    
    // Broadcast active users (optional enhancement)
    io.emit('onlineUsers', Array.from(connectedUsers.keys()));
  });

  // Handle incoming message
  socket.on('sendMessage', async (data) => {
    const { sender, receiver, text } = data;
    
    try {
      // Save to database
      const newMessage = await Message.create({ sender, receiver, text });
      
      // Send to sender so their UI updates
      socket.emit('receiveMessage', newMessage);

      // Send to receiver if they are connected
      const receiverSocketId = connectedUsers.get(receiver);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('receiveMessage', newMessage);
      }
    } catch (err) {
      console.error('Error saving message', err);
    }
  });

  socket.on('disconnect', () => {
    // Find user and remove from connected map
    for (const [userId, socketId] of connectedUsers.entries()) {
      if (socketId === socket.id) {
        connectedUsers.delete(userId);
        io.emit('onlineUsers', Array.from(connectedUsers.keys()));
        break;
      }
    }
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
