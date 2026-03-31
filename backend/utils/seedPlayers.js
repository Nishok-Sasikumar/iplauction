const mongoose = require('mongoose');
const Player = require('../models/Player');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

const playersData = [
  // Set 1 - Marquee Players
  { name: 'Virat Kohli', role: 'Batsman', nationality: 'Indian', basePrice: 2.0, stats: { runs: 6624, strikeRate: 129.15, wickets: 4 }, pastPrice: 17.0, set: 'Set 1' },
  { name: 'Rohit Sharma', role: 'Batsman', nationality: 'Indian', basePrice: 2.0, stats: { runs: 5879, strikeRate: 129.89, wickets: 15 }, pastPrice: 16.0, set: 'Set 1' },
  { name: 'Jasprit Bumrah', role: 'Bowler', nationality: 'Indian', basePrice: 2.0, stats: { runs: 57, strikeRate: 98.27, wickets: 145 }, pastPrice: 12.0, set: 'Set 1' },
  { name: 'Rashid Khan', role: 'Bowler', nationality: 'Overseas', basePrice: 2.0, stats: { runs: 313, strikeRate: 151.21, wickets: 112 }, pastPrice: 15.0, set: 'Set 1' },
  { name: 'Ben Stokes', role: 'All-rounder', nationality: 'Overseas', basePrice: 2.0, stats: { runs: 920, strikeRate: 134.50, wickets: 28 }, pastPrice: 16.25, set: 'Set 1' },
  { name: 'MS Dhoni', role: 'Wicket-keeper', nationality: 'Indian', basePrice: 2.0, stats: { runs: 4978, strikeRate: 135.20, wickets: 0 }, pastPrice: 12.0, set: 'Set 1' },
  { name: 'David Warner', role: 'Batsman', nationality: 'Overseas', basePrice: 2.0, stats: { runs: 5881, strikeRate: 140.69, wickets: 0 }, pastPrice: 12.5, set: 'Set 1' },
  { name: 'Kieron Pollard', role: 'All-rounder', nationality: 'Overseas', basePrice: 2.0, stats: { runs: 3412, strikeRate: 147.32, wickets: 69 }, pastPrice: 6.0, set: 'Set 1' },
  { name: 'Suryakumar Yadav', role: 'Batsman', nationality: 'Indian', basePrice: 2.0, stats: { runs: 2644, strikeRate: 136.78, wickets: 0 }, pastPrice: 8.0, set: 'Set 1' },
  { name: 'Hardik Pandya', role: 'All-rounder', nationality: 'Indian', basePrice: 2.0, stats: { runs: 1963, strikeRate: 146.71, wickets: 50 }, pastPrice: 15.0, set: 'Set 1' },
  // Set 2 - Bowlers
  { name: 'Trent Boult', role: 'Bowler', nationality: 'Overseas', basePrice: 1.5, stats: { runs: 13, strikeRate: 68.42, wickets: 92 }, pastPrice: 8.0, set: 'Set 2' },
  { name: 'Mohammed Shami', role: 'Bowler', nationality: 'Indian', basePrice: 1.5, stats: { runs: 69, strikeRate: 88.46, wickets: 99 }, pastPrice: 6.25, set: 'Set 2' },
  { name: 'Kagiso Rabada', role: 'Bowler', nationality: 'Overseas', basePrice: 1.5, stats: { runs: 186, strikeRate: 114.81, wickets: 99 }, pastPrice: 9.25, set: 'Set 2' },
  { name: 'Yuzvendra Chahal', role: 'Bowler', nationality: 'Indian', basePrice: 1.5, stats: { runs: 37, strikeRate: 44.05, wickets: 166 }, pastPrice: 6.5, set: 'Set 2' },
  // Add more manually or generate
];

// Generate more players to reach 300+
const roles = ['Batsman', 'Bowler', 'All-rounder', 'Wicket-keeper'];
const nationalities = ['Indian', 'Overseas'];
const sets = ['Set 2', 'Set 3', 'Set 4', 'Set 5', 'Set 6', 'Set 7', 'Set 8', 'Set 9', 'Set 10'];

for (let i = 0; i < 290; i++) {
  const role = roles[Math.floor(Math.random() * roles.length)];
  const nationality = nationalities[Math.floor(Math.random() * nationalities.length)];
  const set = sets[Math.floor(Math.random() * sets.length)];
  const basePrice = [0.2, 0.3, 0.4, 0.5, 0.75, 1.0, 1.5, 2.0][Math.floor(Math.random() * 8)];
  
  playersData.push({
    name: `Player ${i + 15}`,
    role: role,
    nationality: nationality,
    basePrice: basePrice,
    stats: {
      runs: Math.floor(Math.random() * 5000),
      wickets: Math.floor(Math.random() * 150),
      strikeRate: Math.floor(Math.random() * 50) + 100
    },
    pastPrice: Math.random() * 10,
    set: set
  });
}

const seedDB = async () => {
  await connectDB();
  await Player.deleteMany({});
  await Player.insertMany(playersData);
  console.log(`Seeded ${playersData.length} players`);
  mongoose.connection.close();
};

seedDB();
