import React, { useEffect, useState } from 'react';
import { Gavel, Clock, TrendingUp, Users, DollarSign, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import AuctionCard from '../components/AuctionCard';

interface AuctionWithBatch {
  id: string;
  batch_id: string;
  start_price: number;
  current_bid: number | null;
  highest_bidder_id: string | null;
  end_time: string;
  status: 'active' | 'ended' | 'cancelled';
  smart_contract_address: string | null;
  created_at: string;
  batch: {
    plant_name: string;
    weight: number;
    image_url: string | null;
    status: string;
  };
  bids_count: number;
}

export default function AuctionMarketplace() {
  const [auctions, setAuctions] = useState<AuctionWithBatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'ending-soon'>('active');

  useEffect(() => {
    fetchAuctions();
    const interval = setInterval(fetchAuctions, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchAuctions = async () => {
    try {
      const { data: auctionsData, error } = await supabase
        .from('auctions')
        .select(`
          *,
          batch:batches(plant_name, weight, image_url, status)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const auctionsWithCounts = await Promise.all(
        (auctionsData || []).map(async (auction) => {
          const { count } = await supabase
            .from('bids')
            .select('*', { count: 'exact', head: true })
            .eq('auction_id', auction.id);

          return {
            ...auction,
            batch: Array.isArray(auction.batch) ? auction.batch[0] : auction.batch,
            bids_count: count || 0
          };
        })
      );

      setAuctions(auctionsWithCounts);
    } catch (error) {
      console.error('Error fetching auctions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredAuctions = () => {
    const now = new Date();

    switch (filter) {
      case 'active':
        return auctions.filter(a => a.status === 'active' && new Date(a.end_time) > now);
      case 'ending-soon':
        const soonThreshold = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        return auctions.filter(
          a => a.status === 'active' &&
          new Date(a.end_time) > now &&
          new Date(a.end_time) <= soonThreshold
        );
      default:
        return auctions;
    }
  };

  const filteredAuctions = getFilteredAuctions();

  const stats = {
    totalActive: auctions.filter(a => a.status === 'active').length,
    totalBids: auctions.reduce((sum, a) => sum + a.bids_count, 0),
    totalValue: auctions.reduce((sum, a) => sum + (a.current_bid || a.start_price), 0),
    endingSoon: auctions.filter(a => {
      const now = new Date();
      const endTime = new Date(a.end_time);
      return a.status === 'active' && endTime > now && endTime <= new Date(now.getTime() + 24 * 60 * 60 * 1000);
    }).length
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Gavel className="h-8 w-8 text-emerald-600" />
            <h1 className="text-3xl font-bold text-slate-900">Auction Marketplace</h1>
          </div>
          <p className="text-slate-600">Fair price discovery through blockchain-powered smart contract auctions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Active Auctions</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalActive}</p>
              </div>
              <Gavel className="h-10 w-10 text-emerald-400" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Bids</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">{stats.totalBids}</p>
              </div>
              <TrendingUp className="h-10 w-10 text-blue-400" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Value</p>
                <p className="text-3xl font-bold text-emerald-600 mt-1">₹{(stats.totalValue / 1000).toFixed(1)}k</p>
              </div>
              <DollarSign className="h-10 w-10 text-emerald-400" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Ending Soon</p>
                <p className="text-3xl font-bold text-amber-600 mt-1">{stats.endingSoon}</p>
              </div>
              <Clock className="h-10 w-10 text-amber-400" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-6">
          <div className="p-6 border-b border-slate-200">
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All Auctions
              </button>
              <button
                onClick={() => setFilter('active')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'active'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Active Only
              </button>
              <button
                onClick={() => setFilter('ending-soon')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'ending-soon'
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Ending Soon
              </button>
            </div>
          </div>

          <div className="p-6">
            {filteredAuctions.length === 0 ? (
              <div className="text-center py-12">
                <Gavel className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">No auctions found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredAuctions.map((auction) => (
                  <AuctionCard
                    key={auction.id}
                    auction={auction}
                    onBidPlaced={fetchAuctions}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
