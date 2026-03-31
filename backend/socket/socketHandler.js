const AuctionEngine = require('../auction-engine/AuctionEngine');

const setupSocketHandlers = (io, redisClient) => {
  const engine = new AuctionEngine(io, redisClient);

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('CREATE_ROOM', async (data) => {
      const { roomId, host, teamName } = data;
      const room = await engine.createRoom(roomId, host, teamName);
      socket.join(roomId);
      socket.emit('ROOM_CREATED', room);
    });

    socket.on('JOIN_ROOM', async (data) => {
      const { roomId, userId, username, teamName } = data;
      const room = await engine.joinRoom(roomId, userId, username, teamName);
      if (room) {
        socket.join(roomId);
        socket.emit('ROOM_JOINED', room);
      } else {
        socket.emit('ERROR_EVENT', { message: 'Room not found' });
      }
    });

    socket.on('START_AUCTION', async (data) => {
      const { roomId } = data;
      await engine.startAuction(roomId);
    });

    socket.on('PLACE_BID', async (data) => {
      const { roomId, userId, bidAmount } = data;
      await engine.placeBid(roomId, userId, bidAmount);
    });

    socket.on('SKIP_PLAYER', async (data) => {
      const { roomId } = data;
      await engine.skipPlayer(roomId);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

module.exports = setupSocketHandlers;
