'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import AuctionBoard from '@/components/AuctionBoard';
import { useAuctionStore } from '@/store/useAuctionStore';

const AuctionPage = () => {
  const params = useParams();
  const roomId = params.roomId as string;
  const { userId } = useAuctionStore();

  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
          <p>Please join from the lobby first.</p>
          <a href="/" className="mt-4 inline-block text-blue-600 hover:underline">Go to Lobby</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-8 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-black text-white text-xl">IPL</div>
           <h1 className="text-xl font-black text-gray-800 tracking-tight">MOCK AUCTION</h1>
        </div>
        <div className="flex items-center gap-6">
           <div className="text-right">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Room ID</p>
              <p className="text-sm font-bold text-gray-800">{roomId}</p>
           </div>
           <div className="h-8 w-[1px] bg-gray-100"></div>
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">
                 {userId.substring(0, 2).toUpperCase()}
              </div>
              <p className="text-sm font-bold text-gray-800">Live</p>
           </div>
        </div>
      </header>
      
      <AuctionBoard roomId={roomId} userId={userId} />
    </div>
  );
};

export default AuctionPage;
