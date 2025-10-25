import React, { useEffect, useState } from 'react';
import { CreditCard, DollarSign, Shield, TrendingUp, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import MicrofinanceCard from '../components/MicrofinanceCard';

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

interface Insurance {
  id: string;
  collector_id: string;
  batch_id: string;
  coverage_amount: number;
  premium: number;
  status: 'active' | 'expired' | 'claimed';
  smart_contract_address: string | null;
  start_date: string;
  end_date: string | null;
  created_at: string;
}

export default function MicrofinancePortal() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [insurance, setInsurance] = useState<Insurance[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLoanForm, setShowLoanForm] = useState(false);
  const [loanFormData, setLoanFormData] = useState({
    amount: '',
    purpose: '',
    tenure: '12'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [loansResult, insuranceResult] = await Promise.all([
        supabase.from('loans').select('*').order('created_at', { ascending: false }),
        supabase.from('insurance_policies').select('*').order('created_at', { ascending: false })
      ]);

      if (loansResult.data) setLoans(loansResult.data);
      if (insuranceResult.data) setInsurance(insuranceResult.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trustScore = Math.floor(Math.random() * 30) + 70;
    const interestRate = trustScore >= 85 ? 8.5 : trustScore >= 75 ? 10.5 : 12.5;

    try {
      const { error } = await supabase.from('loans').insert({
        collector_id: 'demo-collector-' + Date.now(),
        amount: parseFloat(loanFormData.amount),
        purpose: loanFormData.purpose,
        trust_score_at_application: trustScore,
        status: 'pending',
        interest_rate: interestRate,
        tenure_months: parseInt(loanFormData.tenure),
        smart_contract_address: '0x' + Math.random().toString(16).slice(2, 42)
      });

      if (error) throw error;

      setShowLoanForm(false);
      setLoanFormData({ amount: '', purpose: '', tenure: '12' });
      fetchData();
    } catch (error) {
      console.error('Error submitting loan:', error);
      alert('Failed to submit loan application');
    }
  };

  const stats = {
    totalLoans: loans.length,
    approvedLoans: loans.filter(l => l.status === 'approved' || l.status === 'disbursed').length,
    activePolicies: insurance.filter(i => i.status === 'active').length,
    totalCoverage: insurance.reduce((sum, i) => sum + i.coverage_amount, 0)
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
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <CreditCard className="h-8 w-8 text-emerald-600" />
                <h1 className="text-3xl font-bold text-slate-900">Microfinance & Insurance Portal</h1>
              </div>
              <p className="text-slate-600">Financial empowerment through blockchain-verified history</p>
            </div>
            <button
              onClick={() => setShowLoanForm(true)}
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-blue-600 text-white rounded-lg font-semibold hover:from-emerald-700 hover:to-blue-700 transition-all duration-200 flex items-center gap-2"
            >
              <DollarSign className="h-5 w-5" />
              Apply for Loan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Applications</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalLoans}</p>
              </div>
              <CreditCard className="h-10 w-10 text-slate-400" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Approved Loans</p>
                <p className="text-3xl font-bold text-emerald-600 mt-1">{stats.approvedLoans}</p>
              </div>
              <CheckCircle className="h-10 w-10 text-emerald-400" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Active Policies</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">{stats.activePolicies}</p>
              </div>
              <Shield className="h-10 w-10 text-blue-400" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Coverage</p>
                <p className="text-3xl font-bold text-emerald-600 mt-1">₹{(stats.totalCoverage / 100000).toFixed(1)}L</p>
              </div>
              <TrendingUp className="h-10 w-10 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="h-6 w-6 text-emerald-600" />
                Loan Applications
              </h2>
            </div>
            <div className="p-6">
              {loans.length === 0 ? (
                <div className="text-center py-12">
                  <CreditCard className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600">No loan applications yet</p>
                  <button
                    onClick={() => setShowLoanForm(true)}
                    className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700"
                  >
                    Apply Now
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {loans.slice(0, 5).map((loan) => (
                    <MicrofinanceCard key={loan.id} loan={loan} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Shield className="h-6 w-6 text-blue-600" />
                Insurance Policies
              </h2>
            </div>
            <div className="p-6">
              {insurance.length === 0 ? (
                <div className="text-center py-12">
                  <Shield className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600">No insurance policies yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {insurance.slice(0, 5).map((policy) => (
                    <div key={policy.id} className="border border-slate-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-slate-900">Policy #{policy.id.slice(0, 8)}...</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          policy.status === 'active'
                            ? 'bg-emerald-100 text-emerald-700'
                            : policy.status === 'expired'
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}>
                          {policy.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-slate-600">Coverage:</span>
                          <span className="font-semibold text-slate-900 ml-2">₹{policy.coverage_amount.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-slate-600">Premium:</span>
                          <span className="font-semibold text-slate-900 ml-2">₹{policy.premium.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {showLoanForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Apply for Loan</h2>
              <form onSubmit={handleLoanSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Loan Amount (₹)</label>
                  <input
                    type="number"
                    value={loanFormData.amount}
                    onChange={(e) => setLoanFormData({ ...loanFormData, amount: e.target.value })}
                    required
                    min="10000"
                    max="500000"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="Enter amount"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Purpose</label>
                  <textarea
                    value={loanFormData.purpose}
                    onChange={(e) => setLoanFormData({ ...loanFormData, purpose: e.target.value })}
                    required
                    rows={3}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="Equipment, seeds, storage, etc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Tenure (Months)</label>
                  <select
                    value={loanFormData.tenure}
                    onChange={(e) => setLoanFormData({ ...loanFormData, tenure: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="6">6 Months</option>
                    <option value="12">12 Months</option>
                    <option value="18">18 Months</option>
                    <option value="24">24 Months</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowLoanForm(false)}
                    className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-600 to-blue-600 text-white rounded-lg font-semibold hover:from-emerald-700 hover:to-blue-700"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
