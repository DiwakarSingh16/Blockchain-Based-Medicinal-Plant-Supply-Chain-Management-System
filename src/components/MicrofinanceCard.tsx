import React from 'react';
import { CreditCard, TrendingUp, Shield, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface Loan {
  id: string;
  collector_id: string;
  amount: number;
  purpose: string;
  trust_score_at_application: number | null;
  status: 'pending' | 'approved' | 'rejected' | 'disbursed' | 'repaid';
  interest_rate: number | null;
  tenure_months: number | null;
  smart_contract_address: string | null;
  disbursement_date: string | null;
  created_at: string;
}

interface MicrofinanceCardProps {
  loan: Loan;
}

export default function MicrofinanceCard({ loan }: MicrofinanceCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
      case 'disbursed':
        return 'bg-emerald-100 text-emerald-700 border-emerald-300';
      case 'pending':
        return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'repaid':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
      case 'disbursed':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'rejected':
        return <AlertCircle className="h-4 w-4" />;
      case 'repaid':
        return <TrendingUp className="h-4 w-4" />;
      default:
        return <CreditCard className="h-4 w-4" />;
    }
  };

  const monthlyEMI = loan.interest_rate && loan.tenure_months
    ? (loan.amount * (loan.interest_rate / 1200) * Math.pow(1 + loan.interest_rate / 1200, loan.tenure_months)) /
      (Math.pow(1 + loan.interest_rate / 1200, loan.tenure_months) - 1)
    : 0;

  return (
    <div className="border border-slate-200 rounded-lg p-4 hover:border-emerald-300 transition-colors bg-white">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-emerald-600" />
          <span className="text-sm font-semibold text-slate-900">
            Loan #{loan.id.slice(0, 8)}...
          </span>
        </div>
        <div className={`px-2 py-1 rounded-full border text-xs font-bold flex items-center gap-1 ${getStatusColor(loan.status)}`}>
          {getStatusIcon(loan.status)}
          {loan.status.toUpperCase()}
        </div>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600">Amount:</span>
          <span className="font-bold text-slate-900">₹{loan.amount.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600">Purpose:</span>
          <span className="font-semibold text-slate-900">{loan.purpose}</span>
        </div>
        {loan.interest_rate && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Interest Rate:</span>
            <span className="font-semibold text-emerald-600">{loan.interest_rate}% p.a.</span>
          </div>
        )}
        {loan.tenure_months && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Tenure:</span>
            <span className="font-semibold text-slate-900">{loan.tenure_months} months</span>
          </div>
        )}
        {monthlyEMI > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Monthly EMI:</span>
            <span className="font-semibold text-slate-900">₹{monthlyEMI.toFixed(0)}</span>
          </div>
        )}
      </div>

      {loan.trust_score_at_application && (
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="h-4 w-4 text-blue-600" />
            <span className="text-xs font-medium text-blue-700">Trust Score at Application</span>
          </div>
          <div className="text-2xl font-bold text-blue-900">{loan.trust_score_at_application}</div>
        </div>
      )}

      {loan.smart_contract_address && (
        <div className="mt-3 pt-3 border-t border-slate-200">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Smart Contract:</span>
            <span className="font-mono text-slate-700">{loan.smart_contract_address.slice(0, 12)}...</span>
          </div>
        </div>
      )}

      <div className="mt-3 text-xs text-slate-500">
        Applied: {new Date(loan.created_at).toLocaleDateString()}
      </div>
    </div>
  );
}