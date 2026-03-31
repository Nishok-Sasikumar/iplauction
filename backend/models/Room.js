const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomId: { type: String, required: true, unique: true },
  host: { type: String, required: true }, // Username or ID of the host
  users: [{
    userId: { type: String, required: true },
    username: { type: String, required: true },
    teamName: { type: String, required: true },
    budget: { type: Number, default: 100.0 }, // Budget in Crores (standard IPL is 100)
    players: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Player' }]
  }],
  teams: [{ type: String }],
  auctionState: {
    currentPlayer: { type: mongoose.Schema.Types.ObjectId, ref: 'Player', default: null },
    timer: { type: Number, default: 10 },
    highestBid: { type: Number, default: 0 },
    highestBidder: { type: String, default: null }, // userId of the highest bidder
    remainingPlayers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Player' }],
    status: { type: String, enum: ['LOBBY', 'ONGOING', 'COMPLETED'], default: 'LOBBY' },
    currentSet: { type: String, default: 'Set 1' }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Room', roomSchema);
