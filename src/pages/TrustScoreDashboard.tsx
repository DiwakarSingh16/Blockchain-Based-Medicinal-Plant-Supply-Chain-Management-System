import React, { useEffect, useState } from 'react';
import { Shield, TrendingUp, AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import { supabase } from '../lib/supabase';
import TrustScoreCard from '../components/TrustScoreCard';

interface BatchWithScore {
  id: string;
  plant_name: string;
  status: string;
  created_at: string;
  trust_score?: {
    overall_score: number;
    lab_score: number;
    transport_score: number;
    storage_score: number;
    gps_integrity_score: number;
    risk_level: 'low' | 'medium' | 'high';
    factors: string[];
  };
}

export default function TrustScoreDashboard() {
  const [batches, setBatches] = useState<BatchWithScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');

  useEffect(() => {
    fetchBatchesWithScores();
  }, []);

  const fetchBatchesWithScores = async () => {
    try {
      const { data: batchesData, error: batchesError } = await supabase
        .from('batches')
        .select('*')
        .order('created_at', { ascending: false });

      if (batchesError) throw batchesError;

      const batchesWithScores = await Promise.all(
        (batchesData || []).map(async (batch) => {
          const { data: scoreData } = await supabase
            .from('trust_scores')
            .select('*')
            .eq('batch_id', batch.id)
            .maybeSingle();

          return {
            ...batch,
            trust_score: scoreData || undefined
          };
        })
      );

      setBatches(batchesWithScores);
    } catch (error) {
      console.error('Error fetching batches:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBatches = batches.filter(batch => {
    if (filter === 'all') return true;
    return batch.trust_score?.risk_level === filter;
  });

  const stats = {
    total: batches.length,
    low: batches.filter(b => b.trust_score?.risk_level === 'low').length,
    medium: batches.filter(b => b.trust_score?.risk_level === 'medium').length,
    high: batches.filter(b => b.trust_score?.risk_level === 'high').length,
    avgScore: batches.reduce((acc, b) => acc + (b.trust_score?.overall_score || 0), 0) / (batches.length || 1)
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
            <Shield className="h-8 w-8 text-emerald-600" />
            <h1 className="text-3xl font-bold text-slate-900">Trust & Risk Score Dashboard</h1>
          </div>
          <p className="text-slate-600">Real-time risk assessment for all batches based on lab data, transport, storage, and GPS integrity</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Batches</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{stats.total}</p>
              </div>
              <Activity className="h-10 w-10 text-slate-400" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Low Risk</p>
                <p className="text-3xl font-bold text-emerald-600 mt-1">{stats.low}</p>
              </div>
              <CheckCircle className="h-10 w-10 text-emerald-400" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Medium Risk</p>
                <p className="text-3xl font-bold text-amber-600 mt-1">{stats.medium}</p>
              </div>
              <AlertTriangle className="h-10 w-10 text-amber-400" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">High Risk</p>
                <p className="text-3xl font-bold text-red-600 mt-1">{stats.high}</p>
              </div>
              <AlertTriangle className="h-10 w-10 text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Average Trust Score</p>
              <p className="text-4xl font-bold text-slate-900 mt-1">{Math.round(stats.avgScore)}</p>
            </div>
            <TrendingUp className="h-12 w-12 text-emerald-400" />
          </div>
          <div className="mt-4 bg-slate-100 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-full transition-all duration-500"
              style={{ width: `${stats.avgScore}%` }}
            />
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
                All Batches
              </button>
              <button
                onClick={() => setFilter('low')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'low'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Low Risk
              </button>
              <button
                onClick={() => setFilter('medium')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'medium'
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Medium Risk
              </button>
              <button
                onClick={() => setFilter('high')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'high'
                    ? 'bg-red-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                High Risk
              </button>
            </div>
          </div>

          <div className="p-6">
            {filteredBatches.length === 0 ? (
              <div className="text-center py-12">
                <Shield className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">No batches found with this risk level</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredBatches.map((batch) => (
                  <TrustScoreCard
                    key={batch.id}
                    batchId={batch.id}
                    plantName={batch.plant_name}
                    status={batch.status}
                    trustScore={batch.trust_score}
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
