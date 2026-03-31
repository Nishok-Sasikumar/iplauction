'use client';

import React from 'react';
import { useAuctionStore } from '@/store/useAuctionStore';

const TimerBar = () => {
  const { timer, status } = useAuctionStore();

  const getTimerColor = () => {
    if (timer > 5) return 'bg-blue-600';
    if (timer > 2) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getTimerText = () => {
    if (status === 'LOBBY') return 'Ready?';
    if (status === 'COMPLETED') return 'Finished';
    return `${timer}s`;
  };

  return (
    <div className="bg-white rounded-xl shadow-2xl p-6 mb-8 overflow-hidden relative">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800 uppercase tracking-widest text-sm">Timer Remaining</h2>
        <span className={`text-4xl font-extrabold ${timer <= 3 ? 'text-red-600 animate-pulse' : 'text-blue-600'}`}>
          {getTimerText()}
        </span>
      </div>
      
      <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-1000 ease-linear rounded-full ${getTimerColor()}`}
          style={{ width: `${(timer / 10) * 100}%` }}
        ></div>
      </div>
      
      {timer <= 3 && timer > 0 && (
        <div className="absolute inset-0 bg-red-500/5 animate-pulse pointer-events-none"></div>
      )}
    </div>
  );
};

export default TimerBar;
