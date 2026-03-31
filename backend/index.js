require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { createClient } = require('redis');
const { createAdapter } = require('@socket.io/redis-adapter');
const cors = require('cors');
const connectDB = require('./config/db');

// Connect to MongoDB
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// Setup Socket.io
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Setup Redis for Socket.io
const pubClient = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });
const subClient = pubClient.duplicate();

// Import and use socket handlers
const setupSocketHandlers = require('./socket/socketHandler');

const startSocket = async () => {
  try {
    await Promise.all([pubClient.connect(), subClient.connect()]);
    io.adapter(createAdapter(pubClient, subClient));
    console.log('Redis connected and Socket.io adapter set up');
    setupSocketHandlers(io, pubClient);
  } catch (err) {
    console.warn('⚠️ Redis not found. Falling back to local in-memory mode.');
    console.warn('Real-time sync across multiple server instances will be disabled.');
    setupSocketHandlers(io, null);
  }
};

startSocket();

// Basic Route
app.get('/', (req, res) => {
  res.send('IPL Auction Backend is running');
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
