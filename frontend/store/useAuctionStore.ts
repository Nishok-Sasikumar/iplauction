import { create } from 'zustand';

interface Player {
  _id: string;
  name: string;
  role: string;
  nationality: string;
  basePrice: number;
  stats: {
    runs: number;
    wickets: number;
    strikeRate: number;
  };
  image?: string;
}

interface User {
  userId: string;
  username: string;
  teamName: string;
  budget: number;
  players: Player[];
}

interface AuctionState {
  currentPlayer: Player | null;
  timer: number;
  highestBid: number;
  highestBidder: string | null;
  status: 'LOBBY' | 'ONGOING' | 'COMPLETED';
  users: User[];
  roomId: string | null;
  userId: string | null;
  username: string | null;
}

interface AuctionStore extends AuctionState {
  setAuctionState: (state: Partial<AuctionState>) => void;
  updateTimer: (timer: number) => void;
  updateBid: (highestBid: number, highestBidder: string, timer?: number) => void;
  setPlayer: (player: Player) => void;
  setUsers: (users: User[]) => void;
  setRoom: (roomId: string, userId: string, username: string) => void;
}

export const useAuctionStore = create<AuctionStore>((set) => ({
  currentPlayer: null,
  timer: 10,
  highestBid: 0,
  highestBidder: null,
  status: 'LOBBY',
  users: [],
  roomId: null,
  userId: null,
  username: null,

  setAuctionState: (state) => set((prev) => ({ ...prev, ...state })),
  updateTimer: (timer) => set({ timer }),
  updateBid: (highestBid, highestBidder, timer) => 
    set((state) => ({ 
      highestBid, 
      highestBidder, 
      timer: timer !== undefined ? timer : state.timer 
    })),
  setPlayer: (currentPlayer) => set({ 
    currentPlayer, 
    highestBid: currentPlayer.basePrice, 
    highestBidder: null, 
    timer: 10 
  }),
  setUsers: (users) => set({ users }),
  setRoom: (roomId, userId, username) => set({ roomId, userId, username }),
}));
