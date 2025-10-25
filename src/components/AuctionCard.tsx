import React, { useState, useEffect } from 'react';
import { Gavel, Clock, Users, DollarSign, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AuctionData {
  id: string;
  batch_id: string;
  start_price: number;
  current_bid: number | null;
  highest_bidder_id: string | null;
  end_time: string;
  status: 'active' | 'ended' | 'cancelled';
  smart_contract_address: string | null;
  batch: {
    plant_name: string;
    weight: number;
    image_url: string | null;
    status: string;
  };
  bids_count: number;
}

interface AuctionCardProps {
  auction: AuctionData;
  onBidPlaced: () => void;
}

export default function AuctionCard({ auction, onBidPlaced }: AuctionCardProps) {
  const minBid = (auction.current_bid || auction.start_price) + 100;
  const [bidAmount, setBidAmount] = useState(minBid);
  const [timeLeft, setTimeLeft] = useState('');
  const [bidding, setBidding] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const endTime = new Date(auction.end_time).getTime();
      const difference = endTime - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        if (days > 0) {
          setTimeLeft(`${days}d ${hours}h`);
        } else if (hours > 0) {
          setTimeLeft(`${hours}h ${minutes}m`);
        } else {
          setTimeLeft(`${minutes}m ${seconds}s`);
        }
      } else {
        setTimeLeft('Ended');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [auction.end_time]);

  const handlePlaceBid = async () => {
    if (bidAmount < minBid) return;

    setBidding(true);
    try {
      const { data: bidData, error: bidError } = await supabase
        .from('bids')
        .insert({
          auction_id: auction.id,
          bidder_id: 'demo-buyer-' + Date.now(),
          amount: bidAmount,
          tx_hash: '0x' + Math.random().toString(16).slice(2)
        })
        .select()
        .single();

      if (bidError) throw bidError;

      const { error: auctionError } = await supabase
        .from('auctions')
        .update({
          current_bid: bidAmount,
          highest_bidder_id: bidData.bidder_id
        })
        .eq('id', auction.id);

      if (auctionError) throw auctionError;

      onBidPlaced();
      setBidAmount(bidAmount + 100);
    } catch (error) {
      console.error('Error placing bid:', error);
      alert('Failed to place bid');
    } finally {
      setBidding(false);
    }
  };

  const isActive = auction.status === 'active' && timeLeft !== 'Ended';
  const currentPrice = auction.current_bid || auction.start_price;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="bg-gradient-to-r from-blue-600 to-emerald-600 p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gavel className="h-5 w-5" />
            <span className="font-semibold">Smart Contract Auction</span>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-bold ${
            isActive ? 'bg-white text-emerald-700' : 'bg-slate-700 text-white'
          }`}>
            {auction.status.toUpperCase()}
          </div>
        </div>
      </div>

      {auction.batch.image_url && (
        <img
          src={auction.batch.image_url}
          alt={auction.batch.plant_name}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{auction.batch.plant_name}</h3>
          <p className="text-sm text-slate-600">Weight: {auction.batch.weight} kg</p>
          <p className="text-xs text-slate-500">Batch: {auction.batch_id.slice(0, 8)}...</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="h-4 w-4 text-blue-600" />
              <span className="text-xs text-blue-700 font-medium">Current Price</span>
            </div>
            <div className="text-2xl font-bold text-blue-900">₹{currentPrice.toLocaleString()}</div>
          </div>

          <div className={`rounded-lg p-3 border ${
            timeLeft === 'Ended'
              ? 'bg-slate-50 border-slate-200'
              : 'bg-amber-50 border-amber-100'
          }`}>
            <div className="flex items-center gap-2 mb-1">
              <Clock className="h-4 w-4 text-amber-600" />
              <span className="text-xs text-amber-700 font-medium">Time Left</span>
            </div>
            <div className="text-lg font-bold text-amber-900">{timeLeft}</div>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Starting Price:</span>
            <span className="font-semibold text-slate-900">₹{auction.start_price.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Total Bids:</span>
            <span className="font-semibold text-slate-900 flex items-center gap-1">
              <Users className="h-4 w-4" />
              {auction.bids_count}
            </span>
          </div>
          {auction.smart_contract_address && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Contract:</span>
              <span className="font-mono text-xs text-slate-900">{auction.smart_contract_address.slice(0, 10)}...</span>
            </div>
          )}
        </div>

        {isActive && (
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <label className="block text-sm font-medium text-slate-700">
              Place Your Bid
            </label>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 font-semibold">₹</span>
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(Number(e.target.value))}
                  min={minBid}
                  step={100}
                  className="w-full pl-8 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900 font-semibold"
                />
              </div>
              <button
                onClick={handlePlaceBid}
                disabled={bidAmount < minBid || bidding}
                className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-blue-600 text-white rounded-lg font-bold hover:from-emerald-700 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <TrendingUp className="h-4 w-4" />
                {bidding ? 'Placing...' : 'Bid'}
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Minimum bid: ₹{minBid.toLocaleString()}
            </p>
          </div>
        )}

        {!isActive && timeLeft === 'Ended' && (
          <div className="bg-slate-100 rounded-lg p-4 text-center">
            <p className="text-sm font-medium text-slate-600">This auction has ended</p>
            {auction.current_bid && (
              <p className="text-xs text-slate-500 mt-1">Final price: ₹{auction.current_bid.toLocaleString()}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}