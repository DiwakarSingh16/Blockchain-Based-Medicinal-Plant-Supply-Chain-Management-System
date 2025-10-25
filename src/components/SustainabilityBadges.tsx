import React from 'react';
import { Award, Star, Leaf, Shield, Zap, Crown } from 'lucide-react';
import { SustainabilityBadge, UserProfile } from '../types';

interface SustainabilityBadgesProps {
  userProfile: UserProfile;
  className?: string;
}

const SustainabilityBadges: React.FC<SustainabilityBadgesProps> = ({ userProfile, className = '' }) => {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-400 to-gray-600';
      case 'rare': return 'from-blue-400 to-blue-600';
      case 'epic': return 'from-purple-400 to-purple-600';
      case 'legendary': return 'from-yellow-400 to-orange-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'common': return <Leaf className="h-4 w-4" />;
      case 'rare': return <Shield className="h-4 w-4" />;
      case 'epic': return <Zap className="h-4 w-4" />;
      case 'legendary': return <Crown className="h-4 w-4" />;
      default: return <Award className="h-4 w-4" />;
    }
  };

  const getNextLevelPoints = (level: number) => {
    return level * 1000;
  };

  const progressToNextLevel = (userProfile.totalPoints % 1000) / 10;

  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 ${className}`}>
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-6 text-white rounded-t-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">Sustainability Profile</h3>
            <p className="text-purple-100 text-sm">Gamified environmental impact</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">Level {userProfile.level}</div>
            <div className="text-sm text-purple-100">{userProfile.totalPoints} points</div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Progress to Level {userProfile.level + 1}</span>
            <span className="font-medium">{progressToNextLevel.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressToNextLevel}%` }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 text-center">
            {1000 - (userProfile.totalPoints % 1000)} points to next level
          </div>
        </div>

        {/* Badges Grid */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 flex items-center">
            <Award className="h-5 w-5 mr-2 text-purple-600" />
            Earned Badges ({userProfile.badges.length})
          </h4>
          
          <div className="grid grid-cols-2 gap-3">
            {userProfile.badges.map((badge) => (
              <div
                key={badge.id}
                className="relative group cursor-pointer transform hover:scale-105 transition-all duration-200"
              >
                <div className={`bg-gradient-to-br ${getRarityColor(badge.rarity)} p-4 rounded-xl text-white text-center`}>
                  <div className="flex justify-center mb-2">
                    {getRarityIcon(badge.rarity)}
                  </div>
                  <div className="font-semibold text-sm">{badge.name}</div>
                  <div className="text-xs opacity-90">{badge.points} pts</div>
                  {badge.nftTokenId && (
                    <div className="absolute top-2 right-2">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                    </div>
                  )}
                </div>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-black text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                  {badge.description}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-black"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Available Challenges */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900">Available Challenges</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl border border-green-200">
              <div className="flex items-center space-x-3">
                <Leaf className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium text-green-900">Organic Collector</div>
                  <div className="text-sm text-green-600">Collect 10 organic batches</div>
                </div>
              </div>
              <div className="text-green-700 font-semibold">+500 pts</div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-medium text-blue-900">Quality Master</div>
                  <div className="text-sm text-blue-600">Achieve 95%+ verification rate</div>
                </div>
              </div>
              <div className="text-blue-700 font-semibold">+750 pts</div>
            </div>
          </div>
        </div>

        {/* NFT Marketplace Link */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-purple-900">NFT Collection</div>
              <div className="text-sm text-purple-600">
                {userProfile.badges.filter(b => b.nftTokenId).length} badges minted as NFTs
              </div>
            </div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors duration-200">
              View on OpenSea
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SustainabilityBadges;