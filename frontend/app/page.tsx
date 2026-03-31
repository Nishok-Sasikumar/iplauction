'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuctionStore } from '@/store/useAuctionStore';
import { socket } from '@/lib/socket';

export default function Home() {
  const router = useRouter();
  const [roomId, setRoomId] = useState('');
  const [username, setUsername] = useState('');
  const [teamName, setTeamName] = useState('');
  const [isJoinMode, setIsJoinMode] = useState(false);
  const { setRoom, setAuctionState } = useAuctionStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomId || !username || !teamName) return;

    const userId = Math.random().toString(36).substring(7);
    setRoom(roomId, userId, username);
    
    socket.connect();

    if (isJoinMode) {
      socket.emit('JOIN_ROOM', { roomId, userId, username, teamName });
      socket.once('ROOM_JOINED', (room) => {
        setAuctionState(room);
        router.push(`/auction/${roomId}`);
      });
      socket.once('ERROR_EVENT', (err) => {
        alert(err.message);
      });
    } else {
      socket.emit('CREATE_ROOM', { roomId, host: username, teamName });
      socket.once('ROOM_CREATED', (room) => {
        // Find the host user in the returned room object to set the correct userId
        const hostUser = room.users.find((u: any) => u.username === username);
        if (hostUser) {
          setRoom(roomId, hostUser.userId, username);
        }
        setAuctionState(room);
        router.push(`/auction/${roomId}`);
      });
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10 transform transition-all hover:scale-105 duration-300">
        <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/50 mb-6 rotate-3">
             <span className="text-5xl font-black text-white">IPL</span>
          </div>
          <h1 className="text-4xl font-black text-gray-800 tracking-tight text-center">Mock Auction</h1>
          <p className="text-gray-500 font-medium mt-2">{isJoinMode ? 'Join a room to bid' : 'Build your dream team in real-time'}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Room ID</label>
            <input
              type="text"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              placeholder="e.g. IPL2024-FINALS"
              className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-gray-800 font-bold placeholder:font-normal placeholder:text-gray-300"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Your Name</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. Captain Virat"
              className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-gray-800 font-bold placeholder:font-normal placeholder:text-gray-300"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Team Name</label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="e.g. Royal Challengers Bangalore"
              className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-gray-800 font-bold placeholder:font-normal placeholder:text-gray-300"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-black text-xl rounded-2xl shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 transition-all active:scale-95 uppercase tracking-widest"
          >
            {isJoinMode ? 'Join Auction' : 'Create Auction Room'}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col items-center gap-4">
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
             {isJoinMode ? 'Want to host an auction?' : 'Or join existing room'}
           </p>
           <button 
             className="text-blue-600 font-black text-sm uppercase tracking-widest hover:text-blue-700 transition-colors"
             onClick={() => setIsJoinMode(!isJoinMode)}
           >
             {isJoinMode ? 'Create a Room' : 'Join Room via ID'}
           </button>
        </div>
      </div>
    </main>
  );
}
