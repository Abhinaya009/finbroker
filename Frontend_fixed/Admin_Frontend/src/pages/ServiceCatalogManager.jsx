import React, { useState, useEffect } from 'react';
import { PageHeader, SectionCard } from '../components/common';
import {
  fetchServiceCategories,
  fetchServiceTypesByCategory,
  createServiceCategory,
  createServiceType,
} from '../services/api';
import {
  Plus,
  RefreshCw,
  AlertCircle,
  FolderOpen,
  Tag,
  ChevronRight,
  ChevronLeft,
  Layers,
  X,
} from 'lucide-react';

const ServiceCatalogManager = () => {
  // View: 'categories' or 'types'
  const [view, setView] = useState('categories');
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Data
  const [categories, setCategories] = useState([]);
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Add form state
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [showAddType, setShowAddType] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newTypeName, setNewTypeName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Load categories
  const loadCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchServiceCategories();
      setCategories(data);
    } catch (err) {
      setError(err.message || 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  // Load types for selected category
  const loadTypes = async (categoryId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchServiceTypesByCategory(categoryId);
      setTypes(data);
    } catch (err) {
      setError(err.message || 'Failed to load service types');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Select a category to view its types
  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setView('types');
    loadTypes(category.categoryId);
  };

  // Go back to categories
  const handleBack = () => {
    setView('categories');
    setSelectedCategory(null);
    setTypes([]);
  };

  // Add category
  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) return;
    setSubmitting(true);
    try {
      await createServiceCategory(newCategoryName.trim());
      setNewCategoryName('');
      setShowAddCategory(false);
      await loadCategories();
    } catch (err) {
      alert(`Failed to create category: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  // Add type
  const handleAddType = async () => {
    if (!newTypeName.trim() || !selectedCategory) return;
    setSubmitting(true);
    try {
      await createServiceType(selectedCategory.categoryId, newTypeName.trim());
      setNewTypeName('');
      setShowAddType(false);
      await loadTypes(selectedCategory.categoryId);
    } catch (err) {
      alert(`Failed to create service type: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading && categories.length === 0 && types.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader title="Service Catalog" description="Manage service categories and sub-types" />
        <div className="flex flex-col items-center justify-center py-20">
          <RefreshCw size={40} className="text-indigo-500 animate-spin mb-4" />
          <p className="text-slate-600 font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && categories.length === 0 && types.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader title="Service Catalog" description="Manage service categories and sub-types" />
        <div className="flex flex-col items-center justify-center py-20">
          <AlertCircle size={48} className="text-red-500 mb-4" />
          <h3 className="text-xl font-black text-slate-900 mb-2">Failed to Load</h3>
          <p className="text-slate-600 mb-4">{error}</p>
          <button onClick={loadCategories}
            className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-[12px] hover:bg-indigo-700 transition-colors">
            <RefreshCw size={16} /> Retry
          </button>
        </div>
      </div>
    );
  }

  // ======== CATEGORIES VIEW ========
  if (view === 'categories') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <PageHeader title="Service Catalog" description="Manage service categories and sub-types" />
          <div className="flex gap-3">
            <button onClick={loadCategories}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-[12px] hover:bg-slate-50 transition-colors">
              <RefreshCw size={16} /> Refresh
            </button>
            <button onClick={() => setShowAddCategory(true)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white font-bold rounded-[12px] hover:bg-indigo-700 transition-colors">
              <Plus size={16} /> Add Category
            </button>
          </div>
        </div>

        {/* Category count */}
        <div className="bg-white rounded-[16px] border border-slate-200 px-6 py-4 flex items-center gap-3">
          <Layers size={20} className="text-indigo-600" />
          <p className="text-sm font-semibold text-slate-700">
            {categories.length} {categories.length === 1 ? 'category' : 'categories'} configured
          </p>
        </div>

        {/* Categories grid */}
        {categories.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <FolderOpen size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-black text-slate-900 mb-2">No Categories</h3>
            <p className="text-slate-600 mb-4">Create your first service category</p>
            <button onClick={() => setShowAddCategory(true)}
              className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-[12px] hover:bg-indigo-700 transition-colors">
              <Plus size={16} /> Add Category
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div key={cat.categoryId} onClick={() => handleSelectCategory(cat)}
                className="cursor-pointer hover:shadow-lg transition-shadow rounded-[24px]">
                <SectionCard>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                        <FolderOpen size={20} className="text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-slate-900">{cat.name}</h3>
                        <p className="text-xs text-slate-500">ID: {cat.categoryId}</p>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-slate-400" />
                  </div>
                </SectionCard>
              </div>
            ))}
          </div>
        )}

        {/* Add Category Modal */}
        {showAddCategory && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-[24px] w-full max-w-md shadow-xl">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-lg font-black text-slate-900">Add Category</h2>
                <button onClick={() => setShowAddCategory(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-2">Category Name</label>
                  <input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                    placeholder="e.g. Loans, Insurance, Credit Cards"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    autoFocus
                  />
                </div>
              </div>
              <div className="flex gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
                <button onClick={() => setShowAddCategory(false)}
                  className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-900 font-bold rounded-[12px] hover:bg-slate-50">
                  Cancel
                </button>
                <button onClick={handleAddCategory} disabled={submitting || !newCategoryName.trim()}
                  className="flex-1 px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-[12px] hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2">
                  {submitting ? <RefreshCw size={16} className="animate-spin" /> : <Plus size={16} />}
                  {submitting ? 'Creating...' : 'Create'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ======== TYPES VIEW ========
  if (view === 'types' && selectedCategory) {
    return (
      <div className="space-y-6">
        {/* Back button */}
        <button onClick={handleBack}
          className="flex items-center gap-2 px-4 py-2 rounded-[12px] bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition">
          <ChevronLeft size={16} /> Back to Categories
        </button>

        <div className="flex items-center justify-between">
          <PageHeader
            title={selectedCategory.name}
            description={`${types.length} sub-type${types.length !== 1 ? 's' : ''} under this category`}
          />
          <div className="flex gap-3">
            <button onClick={() => loadTypes(selectedCategory.categoryId)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-[12px] hover:bg-slate-50 transition-colors">
              <RefreshCw size={16} /> Refresh
            </button>
            <button onClick={() => setShowAddType(true)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white font-bold rounded-[12px] hover:bg-indigo-700 transition-colors">
              <Plus size={16} /> Add Sub-Type
            </button>
          </div>
        </div>

        {/* Loading types */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <RefreshCw size={40} className="text-indigo-500 animate-spin mb-4" />
            <p className="text-slate-600 font-semibold">Loading sub-types...</p>
          </div>
        ) : types.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Tag size={48} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-black text-slate-900 mb-2">No Sub-Types</h3>
            <p className="text-slate-600 mb-4">Add the first sub-type under {selectedCategory.name}</p>
            <button onClick={() => setShowAddType(true)}
              className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-[12px] hover:bg-indigo-700 transition-colors">
              <Plus size={16} /> Add Sub-Type
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {types.map((type) => (
              <SectionCard key={type.serviceTypeId}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Tag size={20} className="text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900">{type.name}</h3>
                    <p className="text-xs text-slate-500">ID: {type.serviceTypeId}</p>
                  </div>
                </div>
              </SectionCard>
            ))}
          </div>
        )}

        {/* Add Type Modal */}
        {showAddType && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-[24px] w-full max-w-md shadow-xl">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-lg font-black text-slate-900">Add Sub-Type</h2>
                <button onClick={() => setShowAddType(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="bg-indigo-50 p-3 rounded-[12px]">
                  <p className="text-xs text-indigo-600 font-semibold">Category</p>
                  <p className="text-sm font-bold text-indigo-900">{selectedCategory.name}</p>
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-2">Sub-Type Name</label>
                  <input
                    type="text"
                    value={newTypeName}
                    onChange={(e) => setNewTypeName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddType()}
                    placeholder="e.g. Home Loan, Term Insurance"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    autoFocus
                  />
                </div>
              </div>
              <div className="flex gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
                <button onClick={() => setShowAddType(false)}
                  className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-900 font-bold rounded-[12px] hover:bg-slate-50">
                  Cancel
                </button>
                <button onClick={handleAddType} disabled={submitting || !newTypeName.trim()}
                  className="flex-1 px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-[12px] hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2">
                  {submitting ? <RefreshCw size={16} className="animate-spin" /> : <Plus size={16} />}
                  {submitting ? 'Creating...' : 'Create'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default ServiceCatalogManager;
