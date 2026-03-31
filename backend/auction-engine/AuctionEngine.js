const Room = require('../models/Room');
const Player = require('../models/Player');

class AuctionEngine {
  constructor(io, redisClient) {
    this.io = io;
    this.redisClient = redisClient;
    this.intervals = {}; // Store intervals for each room timer
  }

  async createRoom(roomId, host, teamName) {
    const players = await Player.find({ set: 'Set 1' }); // Initial set
    const room = new Room({
      roomId,
      host,
      users: [{
        userId: host + '-' + Math.random().toString(36).substring(7), // Unique host ID
        username: host,
        teamName: teamName,
        budget: 100.0,
        players: []
      }],
      teams: [teamName],
      auctionState: {
        remainingPlayers: players.map(p => p._id),
        status: 'LOBBY',
        currentPlayer: null,
        timer: 10,
        highestBid: 0,
        highestBidder: null
      }
    });
    await room.save();
    return room;
  }

  async joinRoom(roomId, userId, username, teamName) {
    const room = await Room.findOne({ roomId });
    if (!room) return null;

    // Check if user already in room
    const userExists = room.users.find(u => u.userId === userId || u.username === username);
    if (!userExists) {
      room.users.push({
        userId,
        username,
        teamName,
        budget: 100.0,
        players: []
      });
      room.teams.push(teamName);
      await room.save();
    }

    const populatedRoom = await Room.findOne({ roomId })
      .populate('auctionState.currentPlayer')
      .populate('users.players');
    
    // Notify others in room
    this.io.to(roomId).emit('TEAM_UPDATE', populatedRoom.users);
    
    return populatedRoom;
  }

  async startAuction(roomId) {
    const room = await Room.findOne({ roomId }).populate('auctionState.remainingPlayers');
    if (!room) return;

    room.auctionState.status = 'ONGOING';
    await this.nextPlayer(roomId);
  }

  async nextPlayer(roomId) {
    const room = await Room.findOne({ roomId }).populate('auctionState.remainingPlayers');
    if (!room || room.auctionState.remainingPlayers.length === 0) {
      room.auctionState.status = 'COMPLETED';
      await room.save();
      this.io.to(roomId).emit('AUCTION_RESULT', room);
      return;
    }

    const nextPlayer = room.auctionState.remainingPlayers.shift();
    room.auctionState.currentPlayer = nextPlayer._id;
    room.auctionState.highestBid = nextPlayer.basePrice;
    room.auctionState.highestBidder = null;
    room.auctionState.timer = 10;
    
    await room.save();
    const populatedRoom = await Room.findOne({ roomId }).populate('auctionState.currentPlayer').populate('users.players');
    this.io.to(roomId).emit('PLAYER_UPDATE', populatedRoom.auctionState);
    this.startTimer(roomId);
  }

  startTimer(roomId) {
    if (this.intervals[roomId]) clearInterval(this.intervals[roomId]);

    this.intervals[roomId] = setInterval(async () => {
      const room = await Room.findOne({ roomId });
      if (!room || room.auctionState.status !== 'ONGOING') {
        clearInterval(this.intervals[roomId]);
        return;
      }

      if (room.auctionState.timer > 0) {
        room.auctionState.timer -= 1;
        await room.save();
        this.io.to(roomId).emit('TIMER_UPDATE', { timer: room.auctionState.timer });
      } else {
        clearInterval(this.intervals[roomId]);
        await this.handleSoldUnsold(roomId);
      }
    }, 1000);
  }

  async handleSoldUnsold(roomId) {
    const room = await Room.findOne({ roomId }).populate('auctionState.currentPlayer');
    const { highestBidder, highestBid, currentPlayer } = room.auctionState;

    if (highestBidder) {
      // Player Sold
      const userIndex = room.users.findIndex(u => u.userId === highestBidder);
      if (userIndex !== -1) {
        room.users[userIndex].players.push(currentPlayer._id);
        room.users[userIndex].budget -= highestBid;
      }
      this.io.to(roomId).emit('TEAM_UPDATE', room.users);
    } else {
      // Player Unsold
      // Could add to an unsold list for later
    }

    await room.save();
    await this.nextPlayer(roomId);
  }

  async placeBid(roomId, userId, bidAmount) {
    const room = await Room.findOne({ roomId });
    if (!room || room.auctionState.status !== 'ONGOING') return;

    // Validate bid
    const currentBid = room.auctionState.highestBid;
    let requiredIncrement = 0.1;
    if (currentBid >= 1 && currentBid < 5) requiredIncrement = 0.25;
    else if (currentBid >= 5) requiredIncrement = 0.5;

    if (bidAmount < currentBid + requiredIncrement && room.auctionState.highestBidder !== null) {
        // This logic is slightly simplified for now, usually the user just clicks "Bid"
        // and we increment by the required amount.
    }

    // New logic: auto-increment
    const newBid = room.auctionState.highestBidder === null ? room.auctionState.highestBid : room.auctionState.highestBid + requiredIncrement;
    
    // Check budget
    const user = room.users.find(u => u.userId === userId);
    if (!user || user.budget < newBid) {
        this.io.to(userId).emit('ERROR_EVENT', { message: 'Insufficient budget' });
        return;
    }

    room.auctionState.highestBid = newBid;
    room.auctionState.highestBidder = userId;

    // Timer extension: if < 3s, set to 5s
    if (room.auctionState.timer < 3) {
      room.auctionState.timer = 5;
    }

    await room.save();
    this.io.to(roomId).emit('BID_UPDATE', {
      highestBid: room.auctionState.highestBid,
      highestBidder: room.auctionState.highestBidder,
      timer: room.auctionState.timer
    });
  }

  async skipPlayer(roomId) {
    if (this.intervals[roomId]) clearInterval(this.intervals[roomId]);
    await this.nextPlayer(roomId);
  }
}

module.exports = AuctionEngine;
