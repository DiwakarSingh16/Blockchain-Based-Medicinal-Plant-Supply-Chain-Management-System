import React, { useState } from 'react';
import { 
  Package, 
  Camera, 
  MapPin, 
  Wallet,
  QrCode,
  Plus,
  Search,
  Filter,
  TrendingUp,
  CheckCircle,
  Eye,
  Download
} from 'lucide-react';
import { useBatches } from '../hooks/useBatches';
import StatusBadge from '../components/StatusBadge';
import QRCodeGenerator from '../components/QRCodeGenerator';
import MicrofinanceCard from '../components/MicrofinanceCard';
import SustainabilityBadges from '../components/SustainabilityBadges';
import { LoanApplication, UserProfile, SustainabilityBadge } from '../types';

const CollectorPortal: React.FC = () => {
  const { batches, addBatch } = useBatches();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showQRModal, setShowQRModal] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'batches' | 'finance' | 'profile'>('batches');

  const [formData, setFormData] = useState({
    plantName: '',
    weight: '',
    location: '',
    image: null as File | null
  });

  const collectorBatches = batches.filter(batch => 
    batch.collectorName === 'Ravi Kumar' || batch.collectorName === 'Priya Sharma'
  );

  const filteredBatches = collectorBatches.filter(batch => {
    const matchesSearch = batch.plantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         batch.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || batch.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Mock user profile with sustainability badges
  const userProfile: UserProfile = {
    id: 'collector-001',
    name: 'Ravi Kumar',
    role: 'collector',
    trustScore: 87,
    totalPoints: 2450,
    level: 3,
    badges: [
      {
        id: 'organic-pioneer',
        name: 'Organic Pioneer',
        description: 'Collected 50+ organic batches',
        icon: '🌱',
        rarity: 'rare',
        points: 500,
        nftTokenId: 'NFT001'
      },
      {
        id: 'quality-master',
        name: 'Quality Master',
        description: '95%+ verification success rate',
        icon: '🏆',
        rarity: 'epic',
        points: 750,
        nftTokenId: 'NFT002'
      },
      {
        id: 'sustainability-champion',
        name: 'Sustainability Champion',
        description: 'Eco-friendly collection practices',
        icon: '♻️',
        rarity: 'legendary',
        points: 1000,
        nftTokenId: 'NFT003'
      },
      {
        id: 'community-leader',
        name: 'Community Leader',
        description: 'Trained 10+ new collectors',
        icon: '👥',
        rarity: 'rare',
        points: 600
      }
    ],
    didCredential: 'did:polygon:0x1234567890abcdef'
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newBatch = {
      plantName: formData.plantName,
      collectorName: 'Ravi Kumar',
      collectorPhone: '+91-9876543210',
      location: {
        latitude: 28.6139 + (Math.random() - 0.5) * 0.1,
        longitude: 77.2090 + (Math.random() - 0.5) * 0.1,
        address: formData.location
      },
      weight: parseFloat(formData.weight),
      imageUrl: 'https://images.pexels.com/photos/6146968/pexels-photo-6146968.jpeg?auto=compress&cs=tinysrgb&w=300',
      qrCode: `QR_BTH${Date.now()}_2024`,
      status: 'collected' as const,
      aiConfidence: Math.floor(Math.random() * 10) + 90,
      plantSpecies: `${formData.plantName} species`
    };

    addBatch(newBatch);
    setFormData({ plantName: '', weight: '', location: '', image: null });
    setShowCreateForm(false);
  };

  const handleLoanApplication = (application: Omit<LoanApplication, 'id' | 'status'>) => {
    alert(`Loan Application Submitted!\n\nAmount: ₹${application.amount.toLocaleString()}\nPurpose: ${application.purpose}\nInterest Rate: ${application.interestRate}%\n\nYour application will be processed using blockchain-verified trust score.\n\nApplication ID: LA${Date.now()}`);
  };
  const stats = [
    { label: 'Total Batches', value: collectorBatches.length, icon: Package },
    { label: 'Verified', value: collectorBatches.filter(b => b.status === 'verified').length, icon: CheckCircle },
    { label: 'Earnings', value: '₹45,680', icon: Wallet },
    { label: 'Trust Score', value: userProfile.trustScore, icon: TrendingUp }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Collector Portal</h1>
          <p className="text-gray-600 mt-2">Welcome back, {userProfile.name} • Level {userProfile.level} Collector</p>
        </div>
        
        <button
          onClick={() => setShowCreateForm(true)}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:from-green-700 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Plus className="h-5 w-5" />
          <span>New Batch</span>
        </button>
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
                <Icon className="h-8 w-8 text-green-600" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
        {[
          { id: 'batches', label: 'My Batches', icon: Package },
          { id: 'finance', label: 'Microfinance', icon: Wallet },
          { id: 'profile', label: 'Sustainability Profile', icon: TrendingUp }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'batches' && (
        <>
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search batches..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Status</option>
                <option value="collected">Collected</option>
                <option value="in-transit">In Transit</option>
                <option value="at-lab">At Lab</option>
                <option value="verified">Verified</option>
                <option value="shipped">Shipped</option>
              </select>
            </div>
          </div>

          {/* Batches Grid */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredBatches.map((batch) => (
              <div key={batch.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-200">
                <div className="relative">
                  <img
                    src={batch.imageUrl}
                    alt={batch.plantName}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <StatusBadge status={batch.status} />
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                      AI: {batch.aiConfidence}%
                    </div>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{batch.plantName}</h3>
                    <p className="text-sm text-gray-600">{batch.plantSpecies}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Package className="h-4 w-4" />
                      <span>Batch ID: {batch.id}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{batch.location.address}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <QrCode className="h-4 w-4" />
                      <span>Weight: {batch.weight} kg</span>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => setShowQRModal(batch.id)}
                        className="flex-1 bg-green-50 text-green-700 py-2 px-4 rounded-xl text-sm font-medium hover:bg-green-100 transition-colors duration-200 flex items-center justify-center space-x-1"
                      >
                        <Eye className="h-4 w-4" />
                        <span>View QR</span>
                      </button>
                      <button className="flex-1 bg-blue-50 text-blue-700 py-2 px-4 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors duration-200 flex items-center justify-center space-x-1">
                        <Download className="h-4 w-4" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'finance' && (
        <MicrofinanceCard
          collectorTrustScore={userProfile.trustScore}
          onApplyLoan={handleLoanApplication}
        />
      )}

      {activeTab === 'profile' && (
        <SustainabilityBadges userProfile={userProfile} />
      )}
      {/* Create Batch Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Create New Batch</h2>
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Plant Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.plantName}
                  onChange={(e) => setFormData(prev => ({ ...prev, plantName: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="e.g., Sarpagandha, Ashwagandha, Turmeric"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={formData.weight}
                  onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="15.5"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Collection Location
                </label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Village, District, State"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Plant Image
                </label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-green-300 transition-colors duration-200">
                  <Camera className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Click to upload or take photo</p>
                </div>
              </div>
              
              <div className="flex space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-medium hover:from-green-700 hover:to-emerald-700 transition-all duration-200"
                >
                  Create Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full">
            <div className="text-center space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Batch QR Code</h3>
                <p className="text-sm text-gray-600">Batch ID: {showQRModal}</p>
              </div>
              
              <div className="flex justify-center">
                <QRCodeGenerator 
                  value={`https://arogyachain.com/verify/${showQRModal}`}
                  size={200}
                />
              </div>
              
              <div className="space-y-3">
                <button className="w-full bg-green-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-green-700 transition-colors duration-200">
                  Download QR Code
                </button>
                <button 
                  onClick={() => setShowQRModal(null)}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollectorPortal;