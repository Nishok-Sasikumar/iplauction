'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';
import { useAuctionStore } from '@/store/useAuctionStore';

const ResultsPage = () => {
  const params = useParams();
  const roomId = params.roomId as string;
  const { users } = useAuctionStore();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b px-8 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-black text-white text-xl">IPL</div>
           <h1 className="text-xl font-black text-gray-800 tracking-tight">AUCTION RESULTS</h1>
        </div>
        <div className="flex items-center gap-6">
           <div className="text-right">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Room ID</p>
              <p className="text-sm font-bold text-gray-800">{roomId}</p>
           </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col items-center mb-16 text-center">
           <h2 className="text-5xl font-black text-gray-800 tracking-tight mb-4 uppercase">Auction Final Report</h2>
           <p className="text-gray-500 font-medium max-w-2xl text-lg leading-relaxed">The auction has concluded. Here is the final breakdown of team performance, value analysis, and overall rankings based on player statistics and pricing.</p>
        </div>

        {users.length > 0 ? (
          <AnalyticsDashboard teams={users} />
        ) : (
          <div className="flex flex-col items-center justify-center p-20 bg-white rounded-3xl shadow-xl">
             <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center text-4xl mb-6 grayscale opacity-50">🏆</div>
             <p className="text-xl font-bold text-gray-500">No team data found for this room.</p>
             <a href="/" className="mt-8 px-8 py-3 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30">Return to Lobby</a>
          </div>
        )}
      </main>
    </div>
  );
};

export default ResultsPage;
