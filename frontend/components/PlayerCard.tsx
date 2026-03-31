'use client';

import React from 'react';
import { useAuctionStore } from '@/store/useAuctionStore';

const PlayerCard = () => {
  const { currentPlayer } = useAuctionStore();

  if (!currentPlayer) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-500">Waiting for next player...</h2>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-blue-200/50">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 text-white">
        <div className="flex justify-between items-center">
          <span className="px-2 py-1 bg-white/20 rounded text-sm font-medium">
            {currentPlayer.role}
          </span>
          <span className="px-2 py-1 bg-white/20 rounded text-sm font-medium">
            {currentPlayer.nationality}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex flex-col items-center mb-6">
          <div className="w-32 h-32 bg-gray-200 rounded-full mb-4 flex items-center justify-center text-4xl font-bold text-gray-400">
            {currentPlayer.name.split(' ').map(n => n[0]).join('')}
          </div>
          <h2 className="text-3xl font-bold text-gray-800 text-center">{currentPlayer.name}</h2>
          <p className="text-blue-600 font-bold text-xl mt-2">Base Price: ₹{currentPlayer.basePrice} Cr</p>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t pt-4">
          <div className="text-center">
            <p className="text-sm text-gray-500">Runs</p>
            <p className="text-lg font-bold text-gray-800">{currentPlayer.stats.runs}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500">Wickets</p>
            <p className="text-lg font-bold text-gray-800">{currentPlayer.stats.wickets}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500">S/R</p>
            <p className="text-lg font-bold text-gray-800">{currentPlayer.stats.strikeRate}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
