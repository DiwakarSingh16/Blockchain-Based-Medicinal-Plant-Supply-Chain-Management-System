import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  TrendingUp, 
  Package,
  Filter,
  Search,
  Download,
  Eye,
  ShoppingCart,
  CheckCircle,
  Clock,
  Gavel,
  Shield
} from 'lucide-react';
import { useBatches } from '../hooks/useBatches';
import StatusBadge from '../components/StatusBadge';
import TrustScoreCard from '../components/TrustScoreCard';
import AuctionCard from '../components/AuctionCard';
import { TrustScore, Auction } from '../types';

const B2BDashboard: React.FC = () => {
  const { batches } = useBatches();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('verified');
  const [activeTab, setActiveTab] = useState<'marketplace' | 'auctions' | 'analytics'>('marketplace');

  const availableBatches = batches.filter(batch => 
    batch.status === 'verified' || batch.status === 'shipped'
  );

  const filteredBatches = availableBatches.filter(batch => {
    const matchesSearch = batch.plantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         batch.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || batch.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Mock trust scores
  const trustScores: TrustScore[] = filteredBatches.map(batch => ({
    batchId: batch.id,
    overallScore: Math.floor(Math.random() * 30) + 70,
    labScore: Math.floor(Math.random() * 20) + 80,
    transportScore: Math.floor(Math.random() * 25) + 75,
    storageScore: Math.floor(Math.random() * 20) + 80,
    gpsIntegrityScore: Math.floor(Math.random() * 15) + 85,
    riskLevel: Math.random() > 0.7 ? 'medium' : 'low' as 'low' | 'medium' | 'high',
    factors: ['Temperature controlled', 'GPS verified', 'Lab certified'],
    lastUpdated: new Date().toISOString()
  }));

  // Mock auctions
  const activeAuctions: Auction[] = [
    {
      id: 'AUC001',
      batchId: 'BTH001',
      startPrice: 25000,
      currentBid: 32000,
      highestBidder: '0x1234...5678',
      endTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      status: 'active',
      bids: [
        { id: 'BID001', bidder: '0x1234...5678', amount: 32000, timestamp: new Date().toISOString() },
        { id: 'BID002', bidder: '0x9876...5432', amount: 30000, timestamp: new Date().toISOString() }
      ]
    },
    {
      id: 'AUC002',
      batchId: 'BTH003',
      startPrice: 15000,
      currentBid: 18500,
      highestBidder: '0x9876...5432',
      endTime: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString(),
      status: 'active',
      bids: [
        { id: 'BID003', bidder: '0x9876...5432', amount: 18500, timestamp: new Date().toISOString() }
      ]
    }
  ];
  const stats = [
    { label: 'Available Batches', value: availableBatches.length, icon: Package },
    { label: 'Active Auctions', value: activeAuctions.length, icon: Gavel },
    { label: 'Total Sourced', value: '1,847', icon: TrendingUp },
    { label: 'Partner Collectors', value: '156', icon: Building2 }
  ];

  const handleProcurement = (batchId: string) => {
    // Simulate smart contract interaction
    const batch = batches.find(b => b.id === batchId);
    if (batch) {
      alert(`Procurement initiated for ${batch.plantName} (${batchId})\n\nSmart contract will:\n• Lock funds in escrow\n• Transfer ownership\n• Release payment on delivery\n\nTransaction will be recorded on Polygon blockchain.`);
    }
  };

  const handlePlaceBid = (auctionId: string, amount: number) => {
    alert(`Bid placed successfully!\n\nAuction: ${auctionId}\nAmount: ₹${amount.toLocaleString()}\n\nSmart contract will:\n• Lock bid amount in escrow\n• Update highest bid\n• Notify other bidders\n\nTransaction hash: 0x${Math.random().toString(16).substr(2, 40)}`);
  };
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">B2B Procurement Dashboard</h1>
        <p className="text-gray-600 mt-2">Source authentic medicinal plants with blockchain verification</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                </div>
                <Icon className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
        {[
          { id: 'marketplace', label: 'Marketplace', icon: Package },
          { id: 'auctions', label: 'Smart Auctions', icon: Gavel },
          { id: 'analytics', label: 'Trust Analytics', icon: Shield }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
      {/* Map View */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <MapPin className="h-6 w-6 text-blue-500 mr-2" />
          Source Location Map
        </h2>
        <div className="w-full h-64 bg-gray-100 rounded-xl flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500">Interactive map showing verified batch locations</p>
            <p className="text-sm text-gray-400 mt-1">
              {availableBatches.length} verified batches available across India
            </p>
            <div className="flex justify-center space-x-4 mt-3 text-xs">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-600">Verified</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-600">Ready to Ship</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'marketplace' && (
        <>
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by plant name or batch ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Status</option>
                <option value="verified">DNA Verified</option>
                <option value="shipped">Ready to Ship</option>
              </select>
            </div>
          </div>

          {/* Available Batches */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <Package className="h-6 w-6 text-green-500 mr-2" />
                Available Verified Batches ({filteredBatches.length})
              </h2>
            </div>
            
            <div className="divide-y divide-gray-100">
              {filteredBatches.map((batch, index) => (
                <div key={batch.id} className="p-6">
                  <div className="grid xl:grid-cols-3 gap-6">
                    {/* Batch Info */}
                    <div className="xl:col-span-2">
                      <div className="flex items-start space-x-4">
                        <img
                          src={batch.imageUrl}
                          alt={batch.plantName}
                          className="w-20 h-20 rounded-xl object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">{batch.plantName}</h3>
                            <StatusBadge status={batch.status} />
                          </div>
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600">
                            <p><strong>Batch ID:</strong> {batch.id}</p>
                            <p><strong>Weight:</strong> {batch.weight} kg</p>
                            <p><strong>Collector:</strong> {batch.collectorName}</p>
                            <p><strong>Location:</strong> {batch.location.address}</p>
                            <p><strong>Species:</strong> {batch.plantSpecies}</p>
                            <p><strong>AI Confidence:</strong> {batch.aiConfidence}%</p>
                          </div>
                          {batch.verificationDate && (
                            <div className="flex items-center space-x-2 mt-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span className="text-sm text-green-700">
                                Verified on {new Date(batch.verificationDate).toLocaleDateString()}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mt-4">
                        <button className="flex items-center space-x-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors duration-200">
                          <Eye className="h-4 w-4" />
                          <span>View Details</span>
                        </button>
                        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors duration-200">
                          <Download className="h-4 w-4" />
                          <span>DNA Report</span>
                        </button>
                        <button
                          onClick={() => handleProcurement(batch.id)}
                          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl text-sm font-medium hover:from-green-700 hover:to-emerald-700 transition-all duration-200"
                        >
                          <ShoppingCart className="h-4 w-4" />
                          <span>Procure</span>
                        </button>
                      </div>
                    </div>
                    
                    {/* Trust Score */}
                    <div>
                      <TrustScoreCard trustScore={trustScores[index]} className="h-full" />
                    </div>
                  </div>
                  
                  {batch.dnaReportHash && (
                    <div className="mt-4 p-4 bg-green-50 rounded-xl border border-green-100">
                      <h4 className="text-sm font-medium text-green-800 mb-2">Blockchain Verification</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-green-700">
                        <div>
                          <p className="font-medium">IPFS Hash:</p>
                          <p className="font-mono">{batch.ipfsHash}</p>
                        </div>
                        <div>
                          <p className="font-medium">Blockchain TX:</p>
                          <p className="font-mono">{batch.blockchainTxHash}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {filteredBatches.length === 0 && (
                <div className="p-12 text-center">
                  <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No verified batches available matching your criteria</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {activeTab === 'auctions' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Gavel className="h-6 w-6 text-purple-500 mr-2" />
              Smart Contract Auctions
            </h2>
            <p className="text-gray-600 mb-6">
              Participate in transparent, blockchain-powered auctions for premium medicinal plant batches
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {activeAuctions.map((auction) => (
                <AuctionCard
                  key={auction.id}
                  auction={auction}
                  onPlaceBid={handlePlaceBid}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Shield className="h-6 w-6 text-blue-500 mr-2" />
              Trust & Risk Analytics Dashboard
            </h2>
            <p className="text-gray-600 mb-6">
              Comprehensive risk assessment and trust scoring for informed procurement decisions
            </p>
            
            <div className="grid lg:grid-cols-2 gap-6">
              {trustScores.slice(0, 4).map((trustScore) => (
                <TrustScoreCard key={trustScore.batchId} trustScore={trustScore} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Clock className="h-6 w-6 text-orange-500 mr-2" />
            Recent Procurement Orders
          </h2>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            {[1, 2, 3].map((order) => (
              <div key={order} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Order #ORD00{order}</p>
                    <p className="text-sm text-gray-600">3 batches • ₹1,25,000</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-orange-600">Processing</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default B2BDashboard;