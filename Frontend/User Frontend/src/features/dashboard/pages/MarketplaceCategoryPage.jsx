/**
 * Marketplace Category Page
 * Shows all card types within a selected category
 * Temporary dummy data - Will be replaced with API response from backend
 */

import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { MARKETPLACE_CATEGORIES, CARD_TYPES } from '../../../constants/marketplace';
import { ChevronRight, ChevronLeft, IndianRupee, CheckCircle2, ArrowRight } from 'lucide-react';

const MarketplaceCategoryPage = () => {
  const navigate = useNavigate();
  const { categoryId } = useParams();

  // Find the current category
  const category = MARKETPLACE_CATEGORIES.find((cat) => cat.id === categoryId);
  const cardTypes = CARD_TYPES[categoryId] || [];

  if (!category) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Category Not Found</h2>
          <button
            onClick={() => navigate('/marketplace')}
            className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all"
          >
            Back to Marketplace
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const IconComponent = category.icon;

  return (
    <DashboardLayout>
      <div className="space-y-10 animate-in fade-in duration-500 pb-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-3 text-sm">
          <button
            onClick={() => navigate('/marketplace')}
            className="text-slate-500 hover:text-indigo-600 font-semibold transition-colors flex items-center gap-1"
          >
            <ChevronLeft size={16} />
            Marketplace
          </button>
          <ChevronRight size={16} className="text-slate-300" />
          <span className="text-slate-900 font-bold">{category.label}</span>
        </div>

        {/* Category Header */}
        <header className="relative py-12 px-10 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[40px] text-white overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10 flex items-start gap-8">
            <div className="p-6 bg-white/15 rounded-[28px] backdrop-blur-sm border border-white/20">
              <IconComponent size={48} strokeWidth={2.5} />
            </div>
            
            <div className="flex-1">
              <h1 className="text-5xl font-black tracking-tight mb-4">{category.label}</h1>
              <p className="text-xl text-indigo-100 font-medium max-w-2xl">
                {category.description}
              </p>
              <p className="text-sm text-indigo-200 mt-6 font-semibold">
                {cardTypes.length} product types available • Compare and apply instantly
              </p>
            </div>
          </div>
        </header>

        {/* Card Types Grid */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl font-black text-slate-900 mb-2">Choose Your Product Type</h2>
            <p className="text-slate-500 font-medium">Select the type that best matches your needs</p>
          </div>

          {cardTypes.length === 0 ? (
            <div className="bg-slate-50 p-12 rounded-[32px] text-center border border-slate-200">
              <p className="text-slate-500 text-lg font-semibold">No products available in this category yet.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {cardTypes.map((cardType) => (
                <button
                  key={cardType.id}
                  onClick={() => navigate(`/marketplace/${categoryId}/${cardType.id}`)}
                  className="group bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                        {cardType.name}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {cardType.description}
                      </p>
                    </div>
                    
                    <div className="ml-4 p-3 bg-indigo-50 text-indigo-600 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {cardType.minIncome > 0 && (
                    <div className="flex items-center gap-2 mb-4 px-4 py-2 bg-slate-50 rounded-xl w-fit">
                      <IndianRupee size={14} className="text-slate-600" />
                      <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                        Min Income: ₹{cardType.minIncome.toLocaleString()}/month
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    {cardType.benefits?.slice(0, 4).map((benefit, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-slate-600 font-medium leading-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-500">View All Banks</span>
                    <ChevronRight size={18} className="text-indigo-600 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Back Button */}
        <div className="flex justify-center pt-8">
          <button
            onClick={() => navigate('/marketplace')}
            className="flex items-center gap-2 px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-all"
          >
            <ChevronLeft size={18} />
            Back to All Categories
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MarketplaceCategoryPage;
