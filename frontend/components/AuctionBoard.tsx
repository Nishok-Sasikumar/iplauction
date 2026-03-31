'use client';

import React, { useEffect } from 'react';
import { useAuctionStore } from '@/store/useAuctionStore';
import { socket } from '@/lib/socket';
import PlayerCard from './PlayerCard';
import BidPanel from './BidPanel';
import TeamSidebar from './TeamSidebar';
import TimerBar from './TimerBar';
import ComparisonModal from './ComparisonModal';
import { useRouter } from 'next/navigation';

const AuctionBoard = ({ roomId, userId }: { roomId: string, userId: string }) => {
  const router = useRouter();
  const [isComparisonOpen, setIsComparisonOpen] = React.useState(false);
  const { setAuctionState, updateTimer, updateBid, setPlayer, setUsers, status } = useAuctionStore();

  useEffect(() => {
    socket.connect();

    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('ROOM_CREATED', (data) => {
      setAuctionState(data);
    });

    socket.on('ROOM_JOINED', (data) => {
      setAuctionState(data);
    });

    socket.on('PLAYER_UPDATE', (data) => {
      setPlayer(data.currentPlayer);
      setAuctionState({ status: data.status });
    });

    socket.on('TIMER_UPDATE', (data) => {
      updateTimer(data.timer);
    });

    socket.on('BID_UPDATE', (data) => {
      updateBid(data.highestBid, data.highestBidder, data.timer);
    });

    socket.on('TEAM_UPDATE', (data) => {
      setUsers(data);
    });

    socket.on('AUCTION_RESULT', (data) => {
      setAuctionState({ status: 'COMPLETED' });
    });

    return () => {
      socket.disconnect();
      socket.off('connect');
      socket.off('ROOM_CREATED');
      socket.off('PLAYER_UPDATE');
      socket.off('TIMER_UPDATE');
      socket.off('BID_UPDATE');
      socket.off('TEAM_UPDATE');
      socket.off('AUCTION_RESULT');
    };
  }, [roomId, userId, setAuctionState, updateTimer, updateBid, setPlayer, setUsers]);

  const startAuction = () => {
    socket.emit('START_AUCTION', { roomId });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <div className="w-full max-w-7xl mx-auto px-4 py-8 grid grid-cols-12 gap-8 h-[calc(100vh-64px)] overflow-hidden">
        
        {/* Left Side: Teams (3 cols) */}
        <div className="col-span-12 lg:col-span-3 h-full overflow-hidden">
          <TeamSidebar />
        </div>

        {/* Center: Auction Board (6 cols) */}
        <div className="col-span-12 lg:col-span-6 flex flex-col h-full overflow-y-auto pr-2 custom-scrollbar">
          <TimerBar />
          <PlayerCard />
          <BidPanel />
          
          {status === 'LOBBY' && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={startAuction}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-xl text-2xl shadow-xl transition-all hover:-translate-y-1 transform active:scale-95"
              >
                START AUCTION
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Logs/Stats (3 cols) */}
        <div className="col-span-12 lg:col-span-3 h-full overflow-hidden flex flex-col gap-6">
           <div className="bg-white rounded-xl shadow-2xl p-6 flex flex-col gap-4">
              <button
                onClick={() => setIsComparisonOpen(true)}
                className="w-full py-4 bg-gray-50 hover:bg-blue-50 text-gray-800 font-bold rounded-xl border-2 border-dashed border-gray-200 hover:border-blue-200 transition-all flex items-center justify-center gap-3 group"
              >
                <span className="text-xl group-hover:scale-125 transition-transform">📊</span>
                Compare Players
              </button>
              
              {status === 'COMPLETED' && (
                <button
                  onClick={() => router.push(`/results/${roomId}`)}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-3"
                >
                  <span className="text-xl">🏆</span>
                  View Final Results
                </button>
              )}
           </div>

           <div className="bg-white rounded-xl shadow-2xl p-6 flex-1 flex flex-col overflow-hidden">
              <h2 className="text-xl font-bold text-gray-800 mb-6 uppercase tracking-widest text-sm border-b pb-4">Live Activity</h2>
              <div className="flex-1 overflow-y-auto space-y-4">
                 <p className="text-sm text-gray-500 italic">No activity yet...</p>
              </div>
           </div>
        </div>

        <ComparisonModal isOpen={isComparisonOpen} onClose={() => setIsComparisonOpen(false)} />
      </div>
    </div>
  );
};

export default AuctionBoard;
