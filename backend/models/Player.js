const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, enum: ['Batsman', 'Bowler', 'All-rounder', 'Wicket-keeper'], required: true },
  nationality: { type: String, enum: ['Indian', 'Overseas'], required: true },
  basePrice: { type: Number, required: true }, // In Crores (e.g., 2.0, 0.5)
  stats: {
    runs: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    strikeRate: { type: Number, default: 0 }
  },
  pastPrice: { type: Number, default: 0 },
  set: { type: String, required: true }, // e.g., 'Set 1', 'Set 2'
  image: { type: String } // Optional: Player image URL
});

module.exports = mongoose.model('Player', playerSchema);
