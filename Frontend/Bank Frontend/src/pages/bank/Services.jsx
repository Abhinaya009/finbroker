/**
 * Services Page - Category overview with category cards
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Users, CheckCircle, AlertCircle, Layers, Plus } from 'lucide-react';
import BankAppShell from '../../components/layout/BankAppShell';
import CategoryCard from '../../components/services/CategoryCard';
import AddCategoryModal from '../../components/services/AddCategoryModal';
import { useServices } from '../../context/ServicesContext';

const Services = () => {
  const navigate = useNavigate();
  const { services, categories, getStatistics, createCategory } = useServices();
  
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  // Get statistics
  const stats = getStatistics();

  // Group services by category
  const servicesByCategory = Object.keys(categories).reduce((acc, category) => {
    acc[category] = services.filter(s => s.category === category);
    return acc;
  }, {});

  const handleCategoryClick = (category) => {
    navigate(`/services/${category}`);
  };

  const handleCreateCategory = (categoryData) => {
    createCategory(categoryData);
    setIsCategoryModalOpen(false);
  };

  const existingCategoryKeys = Object.keys(categories);

  return (
    <BankAppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Manage Services
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Browse service categories and manage offerings · {stats.totalServices} total services
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-xl border border-indigo-100">
              <Layers size={18} className="text-indigo-600" />
              <span className="text-sm font-semibold text-indigo-900">
                {Object.keys(categories).length} Categories
              </span>
            </div>
            <button
              onClick={() => setIsCategoryModalOpen(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl px-5 py-2.5 text-sm font-semibold hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-lg shadow-indigo-500/30"
            >
              <Plus size={18} />
              Create Category
            </button>
          </div>
        </div>

        {/* Overall Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Services
              </p>
              <TrendingUp size={16} className="text-indigo-500" />
            </div>
            <p className="text-3xl font-bold text-slate-900">{stats.totalServices}</p>
            <p className="text-xs text-slate-500 mt-1">
              {stats.liveServices} live · {stats.pausedServices} paused
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-green-700 uppercase tracking-wider">
                Total Adoption
              </p>
              <Users size={16} className="text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-700">
              {stats.totalAdoption.toLocaleString()}
            </p>
            <p className="text-xs text-green-600 mt-1">Active users across all services</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Avg Approval Rate
              </p>
              <CheckCircle size={16} className="text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-700">{stats.averageApprovalRate}%</p>
            <p className="text-xs text-blue-600 mt-1">Overall service performance</p>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-red-700 uppercase tracking-wider">
                Active Complaints
              </p>
              <AlertCircle size={16} className="text-red-600" />
            </div>
            <p className="text-3xl font-bold text-red-700">{stats.totalComplaints}</p>
            <p className="text-xs text-red-600 mt-1">Require attention</p>
          </div>
        </div>

        {/* Category Cards Section */}
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-slate-900">Service Categories</h2>
            <p className="text-sm text-slate-500 mt-1">
              Select a category to view and manage related services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {Object.keys(categories).map((category) => (
              <CategoryCard
                key={category}
                category={category}
                services={servicesByCategory[category]}
                onClick={handleCategoryClick}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Add Category Modal */}
      <AddCategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        onCreate={handleCreateCategory}
        existingCategories={existingCategoryKeys}
      />
    </BankAppShell>
  );
};

export default Services;
