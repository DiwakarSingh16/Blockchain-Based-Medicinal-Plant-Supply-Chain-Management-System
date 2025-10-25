export interface Batch {
  id: string;
  plantName: string;
  collectorName: string;
  collectorPhone: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  weight: number;
  imageUrl: string;
  qrCode: string;
  status: 'collected' | 'in-transit' | 'at-lab' | 'verified' | 'rejected' | 'shipped';
  createdAt: string;
  verificationDate?: string;
  dnaReportHash?: string;
  ipfsHash?: string;
  blockchainTxHash?: string;
  aiConfidence?: number;
  plantSpecies?: string;
}

export interface Lab {
  id: string;
  name: string;
  certification: string;
  location: string;
}

export interface Buyer {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
}

export interface Payment {
  id: string;
  batchId: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  txHash?: string;
}

export interface TrustScore {
  batchId: string;
  overallScore: number;
  labScore: number;
  transportScore: number;
  storageScore: number;
  gpsIntegrityScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  factors: string[];
  lastUpdated: string;
}

export interface Auction {
  id: string;
  batchId: string;
  startPrice: number;
  currentBid: number;
  highestBidder: string;
  endTime: string;
  status: 'active' | 'ended' | 'cancelled';
  bids: Bid[];
}

export interface Bid {
  id: string;
  bidder: string;
  amount: number;
  timestamp: string;
}

export interface LoanApplication {
  id: string;
  collectorId: string;
  amount: number;
  purpose: string;
  trustScore: number;
  status: 'pending' | 'approved' | 'rejected' | 'disbursed';
  interestRate: number;
  tenure: number;
}

export interface SustainabilityBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
  nftTokenId?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  role: 'collector' | 'lab' | 'buyer' | 'consumer';
  trustScore: number;
  badges: SustainabilityBadge[];
  totalPoints: number;
  level: number;
  didCredential?: string;
}