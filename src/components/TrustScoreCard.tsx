import React from 'react';
import { Shield, AlertCircle } from 'lucide-react';

interface TrustScoreData {
  overall_score: number;
  lab_score: number;
  transport_score: number;
  storage_score: number;
  gps_integrity_score: number;
  risk_level: 'low' | 'medium' | 'high';
  factors: string[];
}

interface TrustScoreCardProps {
  batchId: string;
  plantName: string;
  status: string;
  trustScore?: TrustScoreData;
}

export default function TrustScoreCard({ batchId, plantName, status, trustScore }: TrustScoreCardProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'text-emerald-700 bg-emerald-50 border-emerald-300';
      case 'medium':
        return 'text-amber-700 bg-amber-50 border-amber-300';
      case 'high':
        return 'text-red-700 bg-red-50 border-red-300';
      default:
        return 'text-slate-700 bg-slate-50 border-slate-300';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-red-600';
  };

  if (!trustScore) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
        <h3 className="font-semibold text-lg mb-2">{plantName}</h3>
        <p className="text-slate-600 text-sm mb-4">Batch ID: {batchId.slice(0, 8)}...</p>
        <div className="flex items-center gap-2 text-slate-500">
          <Shield className="h-5 w-5" />
          <span className="text-sm">No trust score available</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg text-slate-900">{plantName}</h3>
          <p className="text-slate-600 text-sm">Batch ID: {batchId.slice(0, 8)}...</p>
        </div>
        <div className={`px-3 py-1 rounded-full border font-medium text-sm ${getRiskColor(trustScore.risk_level)}`}>
          {trustScore.risk_level.toUpperCase()}
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-600">Overall Trust Score</span>
          <span className={`text-3xl font-bold ${getScoreColor(trustScore.overall_score)}`}>
            {trustScore.overall_score}
          </span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${
              trustScore.overall_score >= 80
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-600'
                : trustScore.overall_score >= 60
                ? 'bg-gradient-to-r from-amber-500 to-amber-600'
                : 'bg-gradient-to-r from-red-500 to-red-600'
            }`}
            style={{ width: `${trustScore.overall_score}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-600">Lab Verification</span>
            <span className="font-semibold text-slate-900">{trustScore.lab_score}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${trustScore.lab_score}%` }}
            ></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-600">Transport Integrity</span>
            <span className="font-semibold text-slate-900">{trustScore.transport_score}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${trustScore.transport_score}%` }}
            ></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-600">Storage Conditions</span>
            <span className="font-semibold text-slate-900">{trustScore.storage_score}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${trustScore.storage_score}%` }}
            ></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-600">GPS Tracking</span>
            <span className="font-semibold text-slate-900">{trustScore.gps_integrity_score}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${trustScore.gps_integrity_score}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <div className="flex items-start gap-2">
          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="font-medium text-sm text-slate-900 mb-2">Key Factors:</h4>
            <ul className="space-y-1">
              {trustScore.factors.slice(0, 3).map((factor, index) => (
                <li key={index} className="text-sm text-slate-600">
                  • {factor}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}