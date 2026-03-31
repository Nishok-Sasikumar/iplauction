'use client';

import React from 'react';
import { useAuctionStore } from '@/store/useAuctionStore';
import { socket } from '@/lib/socket';

const BidPanel = () => {
  const { highestBid, highestBidder, userId, roomId, status, users } = useAuctionStore();

  const handleBid = () => {
    if (!roomId || !userId) return;
    
    socket.emit('PLACE_BID', {
      roomId,
      userId,
      bidAmount: highestBid // The backend will handle the increment
    });
  };

  const getRequiredIncrement = () => {
    if (highestBid < 1) return 0.1;
    if (highestBid < 5) return 0.25;
    return 0.5;
  };

  const nextBidAmount = highestBidder === null ? highestBid : highestBid + getRequiredIncrement();

  const currentUser = users.find(u => u.userId === userId);
  const isHighestBidder = highestBidder === userId;

  return (
    <div className="bg-white rounded-xl shadow-2xl p-6 mt-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-gray-500 uppercase tracking-widest text-xs font-bold mb-1">Current Highest Bid</p>
          <h3 className="text-4xl font-extrabold text-blue-600">₹{highestBid.toFixed(2)} Cr</h3>
        </div>
        <div className="text-right">
          <p className="text-gray-500 uppercase tracking-widest text-xs font-bold mb-1">Highest Bidder</p>
          <h4 className={`text-xl font-bold ${isHighestBidder ? 'text-green-500' : 'text-gray-800'}`}>
            {isHighestBidder ? 'YOU' : highestBidder ? (users.find(u => u.userId === highestBidder)?.username || 'Other User') : 'No Bids'}
          </h4>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={handleBid}
          disabled={status !== 'ONGOING' || isHighestBidder || (currentUser && currentUser.budget < nextBidAmount)}
          className={`flex-1 py-4 px-6 rounded-lg text-xl font-bold transition-all transform active:scale-95 shadow-lg
            ${isHighestBidder 
              ? 'bg-green-100 text-green-600 border-2 border-green-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white hover:shadow-blue-200/50 hover:-translate-y-1'
            }
            ${status !== 'ONGOING' ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          {isHighestBidder ? 'Leading Bid' : `Place Bid (₹${nextBidAmount.toFixed(2)} Cr)`}
        </button>
      </div>

      <div className="mt-4 flex justify-between text-sm text-gray-500 font-medium">
        <p>Your Budget: <span className="text-gray-800 font-bold">₹{currentUser?.budget?.toFixed(2) || '0.00'} Cr</span></p>
        <p>Min Increment: <span className="text-gray-800 font-bold">₹{getRequiredIncrement()} Cr</span></p>
      </div>
    </div>
  );
};

export default BidPanel;
