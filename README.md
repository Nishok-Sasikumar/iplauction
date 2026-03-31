# IPL Mock Auction Web Application

A production-grade full-stack real-time IPL Mock Auction application.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), TailwindCSS, Zustand, Framer Motion, Recharts
- **Backend**: Node.js, Express, Socket.io
- **Database**: MongoDB (Mongoose)
- **Caching**: Redis (for Socket.io adapter and room state)

## Features
- **Real-time Bidding**: Instant updates across all clients using WebSockets.
- **Auction Engine**: Automated timer, bid increments, and player set management.
- **Advanced Analytics**: Team strength scores and player performance metrics.
- **Player Comparison**: Side-by-side comparison of up to 4 players.
- **Responsive UI**: Modern, clean, and mobile-friendly design.

## Setup Instructions

### 1. Prerequisites
Ensure you have the following installed:
- Node.js (v18+)
- MongoDB
- Redis

### 2. Backend Setup
```bash
cd backend
npm install
# Update .env with your MongoDB and Redis URLs if different
node utils/seedPlayers.js
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Usage
1. Open `http://localhost:3000`.
2. Enter a Room ID, your Name, and Team Name.
3. Click "Create Auction Room".
4. Once in the room, click "START AUCTION" (only the host can see this).
5. Place bids, compare players, and view the final analytics dashboard.

## System Architecture
- **Single Source of Truth**: All auction state lives on the server.
- **Scalability**: Redis adapter allows for horizontal scaling of WebSocket connections.
- **Consistency**: Server-side validation prevents race conditions in bidding.
