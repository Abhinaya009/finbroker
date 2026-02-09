/**
 * Recommendations Page
 * AI-powered personalized financial product recommendations
 * Based on user profile, income, CIBIL score, and preferences
 * Temporary dummy data - Will be replaced with API response from backend
 */

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import {
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Target,
  ChevronRight,
  Star,
  CheckCircle2,
  AlertCircle,
  Filter,
  IndianRupee,
  Award,
  Zap,
  Clock,
  ThumbsUp,
} from 'lucide-react';

const RecommendationsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('all');

  if (!user) return null;

  // Calculate user's financial health score
  const financialHealthScore = useMemo(() => {
    const cibilWeight = (user.cibilScore / 900) * 40;
    const incomeWeight = Math.min((user.income || user.salary || 0) / 1000000, 1) * 30;
    const profileWeight = (user.interests?.length || 0) / 7 * 15;
    const kycWeight = user.kycStatus === 'VERIFIED' ? 15 : 0;
    return Math.round(cibilWeight + incomeWeight + profileWeight + kycWeight);
  }, [user]);

  // Generate personalized recommendations based on user profile
  // Temporary dummy data - Will be replaced with API response from backend
  const generateRecommendations = () => {
    const recommendations = [];
    const cibilScore = user.cibilScore || 700;
    const monthlyIncome = (user.salary || user.income || 0) / 12;

    // Premium Credit Card Recommendation
    if (cibilScore >= 750 && monthlyIncome >= 80000) {
      recommendations.push({
        id: 'rec_1',
        category: 'Credit Cards',
        priority: 'high',
        title: 'Premium Credit Card',
        provider: 'HDFC Bank',
        interestRate: '19.99% APR',
        matchScore: 95,
        reason: 'Perfect match for your excellent credit score and income level',
        benefits: [
          'Unlimited airport lounge access',
          'Up to 5% cashback on all purchases',
          'Zero forex markup on international transactions',
          'Complimentary golf lessons and spa access',
        ],
        eligibility: {
          minCibil: 750,
          minIncome: 80000,
          met: true,
        },
        estimatedApproval: '99%',
        processingTime: '2-3 days',
        yearlyFee: 12500,
        categoryId: 'credit-cards',
        cardTypeId: 'premium',
      });
    }

    // Personal Loan Recommendation
    if (cibilScore >= 700 && monthlyIncome >= 30000 && (user.existingLoans || 0) < 3) {
      recommendations.push({
        id: 'rec_2',
        category: 'Loans',
        priority: 'medium',
        title: 'Personal Loan - Pre-Approved',
        provider: 'ICICI Bank',
        interestRate: '10.5% p.a.',
        matchScore: 88,
        reason: 'Pre-qualified based on your financial profile',
        benefits: [
          `Loan amount up to ₹${Math.round(monthlyIncome * 30 / 1000)}L`,
          'Interest rate starting at 10.5% p.a.',
          'Flexible tenure up to 5 years',
          'Zero prepayment charges',
        ],
        eligibility: {
          minCibil: 700,
          minIncome: 30000,
          met: true,
        },
        estimatedApproval: '92%',
        processingTime: '24 hours',
        yearlyFee: 0,
        categoryId: 'loans',
        cardTypeId: 'personal',
      });
    }

    // Investment Recommendation
    if (monthlyIncome >= 40000 && user.interests?.includes('Mutual Funds')) {
      recommendations.push({
        id: 'rec_3',
        category: 'Investments',
        priority: 'high',
        title: 'Mutual Fund SIP',
        provider: 'Groww',
        interestRate: 'Market-linked',
        matchScore: 92,
        reason: 'Based on your investment interests and stable income',
        benefits: [
          'Start investing with just ₹500/month',
          'Diversified portfolio of 5000+ funds',
          'Zero commission on all funds',
          'Tax-saving ELSS options available',
        ],
        eligibility: {
          minCibil: 0,
          minIncome: 0,
          met: true,
        },
        estimatedApproval: '100%',
        processingTime: 'Instant',
        yearlyFee: 0,
        categoryId: 'investments',
        cardTypeId: 'mutual-funds',
      });
    }

    // Insurance Recommendation
    if (user.kycStatus === 'VERIFIED' && !user.interests?.includes('Insurance')) {
      recommendations.push({
        id: 'rec_4',
        category: 'Insurance',
        priority: 'medium',
        title: 'Comprehensive Health Insurance',
        provider: 'HDFC ERGO',
        interestRate: 'N/A',
        matchScore: 85,
        reason: 'Essential protection for your financial security',
        benefits: [
          '₹10L sum insured with family coverage',
          'Cashless treatment at 10,000+ hospitals',
          'Pre/post hospitalization covered',
          'No claim bonus increases coverage',
        ],
        eligibility: {
          minCibil: 0,
          minIncome: 0,
          met: true,
        },
        estimatedApproval: '98%',
        processingTime: '1-2 days',
        yearlyFee: 15000,
        categoryId: 'insurance',
        cardTypeId: 'health',
      });
    }

    // Cashback Credit Card for lower income
    if (cibilScore >= 680 && monthlyIncome >= 25000 && monthlyIncome < 80000) {
      recommendations.push({
        id: 'rec_5',
        category: 'Credit Cards',
        priority: 'high',
        title: 'Cashback Credit Card',
        provider: 'Axis Bank',
        interestRate: '24% APR',
        matchScore: 90,
        reason: 'Maximize savings on everyday purchases',
        benefits: [
          'Unlimited 5% cashback on e-commerce',
          'No annual fee for first year',
          '1.5% cashback on all other purchases',
          'No reward redemption cap',
        ],
        eligibility: {
          minCibil: 680,
          minIncome: 25000,
          met: true,
        },
        estimatedApproval: '95%',
        processingTime: '3-5 days',
        yearlyFee: 500,
        categoryId: 'credit-cards',
        cardTypeId: 'cashback',
      });
    }

    // Gold Investment
    if (user.interests?.includes('Gold') || user.interests?.includes('Real Estate')) {
      recommendations.push({
        id: 'rec_6',
        category: 'Investments',
        priority: 'low',
        title: 'Digital Gold Investment',
        provider: 'Groww',
        interestRate: 'Market-linked',
        matchScore: 78,
        reason: 'Safe haven investment matching your preferences',
        benefits: [
          'Buy gold starting from ₹100',
          'Store digitally with 100% purity guarantee',
          'Sell anytime at live market rates',
          'Delivery option available',
        ],
        eligibility: {
          minCibil: 0,
          minIncome: 0,
          met: true,
        },
        estimatedApproval: '100%',
        processingTime: 'Instant',
        yearlyFee: 0,
        categoryId: 'investments',
        cardTypeId: 'bonds',
      });
    }

    // Sort by match score
    return recommendations.sort((a, b) => b.matchScore - a.matchScore);
  };

  const allRecommendations = generateRecommendations();

  // Filter recommendations
  const filteredRecommendations = useMemo(() => {
    if (selectedFilter === 'all') return allRecommendations;
    return allRecommendations.filter((rec) => rec.priority === selectedFilter);
  }, [selectedFilter, allRecommendations]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'low':
        return 'bg-slate-50 text-slate-700 border-slate-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500 pb-20">
        {/* Hero Header */}
        <header className="relative py-12 px-10 bg-gradient-to-br from-purple-600 via-indigo-600 to-indigo-800 rounded-[40px] text-white overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-white/20 backdrop-blur-sm">
              <Sparkles size={14} className="text-amber-400" />
              AI-Powered Recommendations
            </div>

            <h1 className="text-5xl font-black tracking-tight mb-4">
              Personalized for You
            </h1>
            <p className="text-xl text-indigo-100 font-medium max-w-2xl mb-8">
              Smart recommendations based on your financial profile, credit score, and preferences.
            </p>

            {/* Financial Health Score */}
            <div className="flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-3 px-6 py-3 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
                <Target size={24} className="text-emerald-400" />
                <div>
                  <p className="text-xs text-indigo-200 font-bold uppercase tracking-wider">
                    Financial Health Score
                  </p>
                  <p className="text-2xl font-black">{financialHealthScore}/100</p>
                </div>
              </div>

              <div className="flex items-center gap-3 px-6 py-3 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
                <Award size={24} className="text-amber-400" />
                <div>
                  <p className="text-xs text-indigo-200 font-bold uppercase tracking-wider">
                    Match Quality
                  </p>
                  <p className="text-2xl font-black">
                    {allRecommendations.length > 0
                      ? Math.round(
                          allRecommendations.reduce((sum, rec) => sum + rec.matchScore, 0) /
                            allRecommendations.length
                        )
                      : 0}
                    %
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 px-6 py-3 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
                <CheckCircle2 size={24} className="text-cyan-400" />
                <div>
                  <p className="text-xs text-indigo-200 font-bold uppercase tracking-wider">
                    Recommendations
                  </p>
                  <p className="text-2xl font-black">{allRecommendations.length}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="flex items-center justify-between gap-4 bg-white p-6 rounded-[28px] shadow-sm border border-slate-100 flex-wrap">
          <div className="flex items-center gap-3">
            <Filter size={20} className="text-slate-400" />
            <h3 className="text-lg font-bold text-slate-900">Filter by Priority:</h3>
            <div className="flex gap-2">
              {[
                { id: 'all', label: 'All' },
                { id: 'high', label: 'High Priority' },
                { id: 'medium', label: 'Medium Priority' },
                { id: 'low', label: 'Low Priority' },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    selectedFilter === filter.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-slate-500 font-semibold">
            Showing {filteredRecommendations.length} of {allRecommendations.length} recommendations
          </p>
        </div>

        {/* Recommendations Grid */}
        {filteredRecommendations.length === 0 ? (
          <div className="bg-slate-50 p-16 rounded-[32px] text-center border border-slate-200">
            <AlertCircle size={48} className="text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 text-lg font-bold mb-2">No Recommendations Found</p>
            <p className="text-slate-500 font-medium mb-6">
              Try adjusting your filters or complete your profile to get personalized recommendations.
            </p>
            <button
              onClick={() => navigate('/profile')}
              className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all"
            >
              Complete Profile
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredRecommendations.map((recommendation) => (
              <div
                key={recommendation.id}
                className="group bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 hover:border-indigo-500 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Left: Recommendation Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getPriorityColor(
                              recommendation.priority
                            )}`}
                          >
                            {recommendation.priority} Priority
                          </span>
                          <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold">
                            {recommendation.category}
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold text-slate-900 mb-2">
                          {recommendation.title}
                        </h3>
                        <p className="text-sm text-slate-500 font-semibold mb-4">
                          by {recommendation.provider}
                        </p>

                        {/* Match Score */}
                        <div className="flex items-center gap-3 mb-4">
                          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-xl">
                            <Target size={18} className="text-emerald-600" />
                            <span className="text-sm font-bold text-emerald-700">
                              {recommendation.matchScore}% Match
                            </span>
                          </div>
                          <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-xl">
                            <Star size={18} className="text-amber-600 fill-amber-600" />
                            <span className="text-sm font-bold text-amber-700">
                              {recommendation.estimatedApproval} Approval Rate
                            </span>
                          </div>
                        </div>

                        {/* Reason */}
                        <div className="flex items-start gap-3 mb-6 p-4 bg-indigo-50 rounded-2xl">
                          <ThumbsUp size={20} className="text-indigo-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider mb-1">
                              Why This?
                            </p>
                            <p className="text-sm text-slate-700 font-medium leading-relaxed">
                              {recommendation.reason}
                            </p>
                          </div>
                        </div>

                        {/* Benefits */}
                        <div className="mb-6">
                          <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-3">
                            Key Benefits
                          </p>
                          <div className="grid sm:grid-cols-2 gap-3">
                            {recommendation.benefits.map((benefit, index) => (
                              <div key={index} className="flex items-start gap-2">
                                <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-slate-600 font-medium leading-tight">
                                  {benefit}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Quick Info */}
                        <div className="flex flex-wrap gap-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Clock size={16} className="text-slate-400" />
                            <span className="text-slate-600 font-semibold">
                              Processing: {recommendation.processingTime}
                            </span>
                          </div>
                          {recommendation.yearlyFee > 0 && (
                            <div className="flex items-center gap-2 text-sm">
                              <IndianRupee size={16} className="text-slate-400" />
                              <span className="text-slate-600 font-semibold">
                                Annual Fee: ₹{recommendation.yearlyFee.toLocaleString()}
                              </span>
                            </div>
                          )}
                          {recommendation.yearlyFee === 0 && (
                            <div className="flex items-center gap-2 text-sm">
                              <Zap size={16} className="text-emerald-500" />
                              <span className="text-emerald-600 font-bold">Zero Annual Fee</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: CTA */}
                  <div className="flex flex-col justify-between items-end gap-4 min-w-[200px]">
                    <button
                      onClick={() =>
                        navigate(
                          `/marketplace/${recommendation.categoryId}/${recommendation.cardTypeId}`
                        )
                      }
                      className="w-full px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                    >
                      View Details
                      <ChevronRight size={18} />
                    </button>
                    <button
                      onClick={() =>
                        navigate('/compare-services', {
                          state: { services: allRecommendations },
                        })
                      }
                      className="w-full px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-all"
                    >
                      Compare Options
                    </button>

                    {/* Eligibility Status */}
                    {recommendation.eligibility.met ? (
                      <div className="w-full flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-xl border border-emerald-200">
                        <CheckCircle2 size={16} className="text-emerald-600" />
                        <span className="text-xs font-bold text-emerald-700">You're Eligible!</span>
                      </div>
                    ) : (
                      <div className="w-full flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-xl border border-amber-200">
                        <AlertCircle size={16} className="text-amber-600" />
                        <span className="text-xs font-bold text-amber-700">Check Eligibility</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Profile Completion CTA */}
        {financialHealthScore < 70 && (
          <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-12 rounded-[48px] text-white relative overflow-hidden shadow-2xl">
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px]" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/20 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-indigo-500/30">
                  <TrendingUp size={14} className="text-amber-400" />
                  Unlock Better Recommendations
                </div>

                <h3 className="text-4xl font-black mb-6 leading-tight">
                  Complete Your Profile for Better Matches
                </h3>

                <p className="text-slate-300 text-lg leading-relaxed">
                  A complete profile helps us provide more accurate recommendations tailored to your
                  financial goals. Verified users get access to premium offers and better approval rates.
                </p>
              </div>

              <div className="flex flex-col gap-4 min-w-[280px]">
                <button
                  onClick={() => navigate('/profile')}
                  className="px-10 py-6 bg-white text-slate-900 rounded-[24px] font-black text-lg hover:bg-indigo-50 transition-all shadow-2xl hover:scale-105 active:scale-95"
                >
                  Complete Profile
                </button>
                <p className="text-center text-slate-400 text-sm font-bold">
                  ⚡ Boost your score to {financialHealthScore + 30}/100
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </DashboardLayout>
  );
};

export default RecommendationsPage;
