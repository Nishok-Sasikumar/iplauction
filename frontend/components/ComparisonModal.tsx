'use client';

import React, { useState } from 'react';
import { useAuctionStore } from '@/store/useAuctionStore';

const ComparisonModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { users } = useAuctionStore();
  const allPlayers = users.flatMap(u => u.players);
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);

  if (!isOpen) return null;

  const togglePlayer = (id: string) => {
    if (selectedPlayers.includes(id)) {
      setSelectedPlayers(selectedPlayers.filter(p => p !== id));
    } else if (selectedPlayers.length < 4) {
      setSelectedPlayers([...selectedPlayers, id]);
    }
  };

  const getComparisonData = () => {
    return allPlayers.filter(p => selectedPlayers.includes(p._id));
  };

  const comparisonData = getComparisonData();

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-5xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col h-[85vh]">
        <div className="p-10 bg-gradient-to-r from-blue-600 to-indigo-700 flex justify-between items-center text-white">
          <div className="flex flex-col">
             <h2 className="text-4xl font-black uppercase tracking-tight">Player Comparison</h2>
             <p className="text-white/60 font-bold text-sm mt-1 uppercase tracking-widest">Select up to 4 players to compare their performance</p>
          </div>
          <button 
            onClick={onClose} 
            className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-2xl flex items-center justify-center transition-all active:scale-90"
          >
            <span className="text-3xl font-black">×</span>
          </button>
        </div>

        <div className="flex-1 p-10 overflow-y-auto">
          {/* Player Selection List */}
          <div className="flex gap-4 overflow-x-auto pb-8 border-b border-gray-100 mb-8 custom-scrollbar">
             {allPlayers.map(player => (
                <button
                  key={player._id}
                  onClick={() => togglePlayer(player._id)}
                  className={`flex-shrink-0 px-6 py-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 group
                    ${selectedPlayers.includes(player._id) 
                      ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-500/30' 
                      : 'bg-white border-gray-100 text-gray-500 hover:border-blue-100 hover:bg-blue-50'
                    }
                  `}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black transition-all
                    ${selectedPlayers.includes(player._id) ? 'bg-white/20' : 'bg-gray-100 group-hover:bg-blue-100 group-hover:text-blue-600'}
                  `}>
                    {player.name[0]}
                  </div>
                  <span className="font-bold text-sm whitespace-nowrap">{player.name}</span>
                </button>
             ))}
          </div>

          {/* Comparison Table */}
          {comparisonData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               {comparisonData.map(player => (
                  <div key={player._id} className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-500">
                     <div className="flex flex-col items-center text-center mb-8">
                        <div className="w-20 h-20 bg-white shadow-lg rounded-2xl flex items-center justify-center text-4xl font-black text-blue-600 mb-4">
                           {player.name[0]}
                        </div>
                        <h3 className="text-2xl font-black text-gray-800 leading-tight">{player.name}</h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 text-[10px] font-black rounded-full mt-3 uppercase tracking-widest">{player.role}</span>
                     </div>

                     <div className="space-y-6">
                        <div className="flex justify-between items-center group">
                           <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Runs</span>
                           <span className="text-xl font-black text-gray-800 group-hover:text-blue-600 transition-colors">{player.stats.runs}</span>
                        </div>
                        <div className="flex justify-between items-center group">
                           <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Wickets</span>
                           <span className="text-xl font-black text-gray-800 group-hover:text-blue-600 transition-colors">{player.stats.wickets}</span>
                        </div>
                        <div className="flex justify-between items-center group">
                           <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Strike Rate</span>
                           <span className="text-xl font-black text-gray-800 group-hover:text-blue-600 transition-colors">{player.stats.strikeRate}</span>
                        </div>
                        <div className="flex justify-between items-center group border-t pt-6">
                           <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Score</span>
                           <span className="text-2xl font-black text-blue-600">
                             {Math.round((player.stats.runs * 0.3) + (player.stats.wickets * 0.5) + (player.stats.strikeRate * 0.2))}
                           </span>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-20 opacity-30">
               <div className="text-8xl mb-6">📊</div>
               <p className="text-2xl font-black text-gray-400 uppercase tracking-widest">Select players to compare</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;
