'use client';

import React from 'react';
import { useAuctionStore } from '@/store/useAuctionStore';

const TeamSidebar = () => {
  const { users } = useAuctionStore();

  return (
    <div className="bg-white rounded-xl shadow-2xl p-6 h-full overflow-y-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 uppercase tracking-widest text-sm border-b pb-4">Teams</h2>
      <div className="space-y-6">
        {users.map((user) => (
          <div key={user.userId} className="p-4 rounded-lg bg-gray-50 hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100 group">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-gray-800 text-lg group-hover:text-blue-700">{user.teamName}</h3>
              <span className="text-xs text-gray-500 font-medium">({user.username})</span>
            </div>
            
            <div className="flex justify-between text-sm mb-4">
              <span className="text-gray-600">Budget:</span>
              <span className="font-bold text-blue-600">₹{user.budget.toFixed(2)} Cr</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {user.players.length === 0 ? (
                <p className="text-xs text-gray-400 italic">No players yet</p>
              ) : (
                user.players.slice(0, 5).map((player) => (
                  <span key={player._id} className="px-2 py-1 bg-white border border-gray-200 text-xs font-medium rounded-full text-gray-600 shadow-sm">
                    {player.name}
                  </span>
                ))
              )}
              {user.players.length > 5 && (
                <span className="px-2 py-1 bg-white border border-gray-200 text-xs font-medium rounded-full text-gray-400">
                  +{user.players.length - 5} more
                </span>
              )}
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
               <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Players</span>
               <span className="text-lg font-black text-blue-600">{user.players.length}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamSidebar;
