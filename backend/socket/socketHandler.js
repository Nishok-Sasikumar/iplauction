const AuctionEngine = require('../auction-engine/AuctionEngine');

const setupSocketHandlers = (io, redisClient) => {
  const engine = new AuctionEngine(io, redisClient);

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('CREATE_ROOM', async (data) => {
      const { roomId, host, teams } = data;
      const room = await engine.createRoom(roomId, host, teams);
      socket.join(roomId);
      socket.emit('ROOM_CREATED', room);
    });

    socket.on('JOIN_ROOM', async (data) => {
      const { roomId, userId, username, teamName } = data;
      socket.join(roomId);
      // Logic to add user to room model
      // Then emit room state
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
