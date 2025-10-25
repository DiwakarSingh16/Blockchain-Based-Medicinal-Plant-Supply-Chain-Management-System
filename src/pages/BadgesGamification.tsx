import React, { useEffect, useState } from 'react';
import { Award, Star, Trophy, TrendingUp, Crown, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';
import SustainabilityBadges from '../components/SustainabilityBadges';

interface Badge {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
  criteria: any;
  nft_contract_address: string | null;
  created_at: string;
}

interface UserBadge {
  id: string;
  user_id: string;
  badge_id: string;
  nft_token_id: string | null;
  earned_at: string;
  badge: Badge;
}

export default function BadgesGamification() {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [userBadges, setUserBadges] = useState<UserBadge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [badgesResult, userBadgesResult] = await Promise.all([
        supabase.from('sustainability_badges').select('*').order('points', { ascending: false }),
        supabase.from('user_badges').select('*, badge:sustainability_badges(*)').order('earned_at', { ascending: false })
      ]);

      if (badgesResult.data) setBadges(badgesResult.data);
      if (userBadgesResult.data) {
        const formattedData = userBadgesResult.data.map(ub => ({
          ...ub,
          badge: Array.isArray(ub.badge) ? ub.badge[0] : ub.badge
        }));
        setUserBadges(formattedData);
      }
    } catch (error) {
      console.error('Error fetching badges:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalPoints = userBadges.reduce((sum, ub) => sum + (ub.badge?.points || 0), 0);
  const level = Math.floor(totalPoints / 1000) + 1;

  const rarityConfig = {
    common: { color: 'from-slate-400 to-slate-600', bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300' },
    rare: { color: 'from-blue-400 to-blue-600', bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
    epic: { color: 'from-purple-400 to-purple-600', bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-300' },
    legendary: { color: 'from-amber-400 to-amber-600', bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300' }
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
            <Trophy className="h-8 w-8 text-amber-600" />
            <h1 className="text-3xl font-bold text-slate-900">Sustainability Badges & Achievements</h1>
          </div>
          <p className="text-slate-600">Earn NFT badges for sustainable practices and verified contributions</p>
        </div>

        <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-xl shadow-lg p-8 mb-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Crown className="h-10 w-10" />
              </div>
              <div className="text-4xl font-bold mb-1">{level}</div>
              <div className="text-emerald-100">Current Level</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Star className="h-10 w-10" />
              </div>
              <div className="text-4xl font-bold mb-1">{totalPoints}</div>
              <div className="text-emerald-100">Total Points</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Award className="h-10 w-10" />
              </div>
              <div className="text-4xl font-bold mb-1">{userBadges.length}</div>
              <div className="text-emerald-100">Badges Earned</div>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span>Progress to Level {level + 1}</span>
              <span>{totalPoints % 1000} / 1000</span>
            </div>
            <div className="bg-white/20 rounded-full h-3 overflow-hidden">
              <div
                className="bg-white h-full rounded-full transition-all duration-500"
                style={{ width: `${(totalPoints % 1000) / 10}%` }}
              />
            </div>
          </div>
        </div>

        {userBadges.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-amber-600" />
                Your Earned Badges
              </h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userBadges.map((userBadge) => {
                  const config = rarityConfig[userBadge.badge.rarity];
                  return (
                    <div
                      key={userBadge.id}
                      className={`border-2 rounded-xl p-6 ${config.border} ${config.bg} hover:scale-105 transition-transform`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-16 h-16 bg-gradient-to-br ${config.color} rounded-full flex items-center justify-center text-3xl shadow-lg`}>
                          {userBadge.badge.icon || '🏆'}
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-bold ${config.bg} ${config.text} border ${config.border}`}>
                          {userBadge.badge.rarity.toUpperCase()}
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{userBadge.badge.name}</h3>
                      <p className="text-sm text-slate-600 mb-3">{userBadge.badge.description}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                        <div className="flex items-center gap-1 text-amber-600">
                          <Star className="h-4 w-4 fill-current" />
                          <span className="font-bold">{userBadge.badge.points}</span>
                        </div>
                        <div className="text-xs text-slate-500">
                          {new Date(userBadge.earned_at).toLocaleDateString()}
                        </div>
                      </div>
                      {userBadge.nft_token_id && (
                        <div className="mt-3 pt-3 border-t border-slate-200">
                          <div className="text-xs text-slate-500">
                            NFT Token: {userBadge.nft_token_id.slice(0, 10)}...
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Award className="h-6 w-6 text-emerald-600" />
              All Available Badges
            </h2>
          </div>
          <div className="p-6">
            {badges.length === 0 ? (
              <div className="text-center py-12">
                <Award className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">No badges available yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {badges.map((badge) => {
                  const config = rarityConfig[badge.rarity];
                  const isEarned = userBadges.some(ub => ub.badge_id === badge.id);
                  return (
                    <div
                      key={badge.id}
                      className={`border-2 rounded-xl p-6 ${config.border} ${isEarned ? config.bg : 'bg-white opacity-60'} transition-all`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-16 h-16 bg-gradient-to-br ${config.color} rounded-full flex items-center justify-center text-3xl shadow-lg ${!isEarned && 'grayscale'}`}>
                          {badge.icon || '🏆'}
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-bold ${config.bg} ${config.text} border ${config.border}`}>
                          {badge.rarity.toUpperCase()}
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{badge.name}</h3>
                      <p className="text-sm text-slate-600 mb-3">{badge.description}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                        <div className="flex items-center gap-1 text-amber-600">
                          <Star className="h-4 w-4 fill-current" />
                          <span className="font-bold">{badge.points}</span>
                        </div>
                        {isEarned ? (
                          <span className="text-xs font-bold text-emerald-600">EARNED</span>
                        ) : (
                          <span className="text-xs font-bold text-slate-400">LOCKED</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
