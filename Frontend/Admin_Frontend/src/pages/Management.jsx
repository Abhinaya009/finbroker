import React, { useState } from 'react';
import { BANKS_HIERARCHY } from '../data/banksHierarchy';
import {
  CategoryCard,
  CardGrid,
  BackButton,
} from '../components/common/HierarchyComponents';
import { PageHeader, SectionCard } from '../components/common';

// TODO: MANAGEMENT API INTEGRATION
// This page allows managing bank services and configurations
//
// 1. GET /api/banks/hierarchy
//    Purpose: Fetch complete banks hierarchy with all categories and services
//    Expected Response: Same structure as BANKS_HIERARCHY from mock data
//
// 2. PUT /api/banks/{bankId}/services/{serviceId}/status
//    HTTP Method: PUT
//    Purpose: Update status of a service (enable/disable)
//    Request Body: { status: 'active' | 'inactive' }
//    Expected Response: { success: boolean, message: string }
//
// 3. DELETE /api/banks/{bankId}/services/{serviceId}
//    HTTP Method: DELETE
//    Purpose: Discontinue/remove a service
//    Expected Response: { success: boolean, message: string }
//
// 4. POST /api/banks/{bankId}/services
//    HTTP Method: POST
//    Purpose: Add new service to a bank
//    Request Body: { name: string, type: string, details: object }
//    Expected Response: { id: string, name: string, status: string }

const Management = () => {
  const [currentLevel, setCurrentLevel] = useState('banks');
  const [selectedBank, setSelectedBank] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const selectBank = (bank) => {
    setSelectedBank(bank);
    setCurrentLevel('categories');
  };

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setCurrentLevel('subcategories');
  };

  const selectSubCategory = (subCategory) => {
    setSelectedSubCategory(subCategory);
    setCurrentLevel('services');
  };

  const goBack = () => {
    if (currentLevel === 'services') {
      setCurrentLevel('subcategories');
    } else if (currentLevel === 'subcategories') {
      setCurrentLevel('categories');
    } else if (currentLevel === 'categories') {
      setCurrentLevel('banks');
      setSelectedBank(null);
    }
  };

  const handleDiscontinueService = (service) => {
    // TODO: REPLACE WITH API CALL
    // HTTP Method: PUT or DELETE
    // Endpoint: /api/banks/{selectedBank.id}/services/{service.id}/discontinue
    // Purpose: Discontinue a service offered by a bank
    // Request Body: { reason: string, discontinueDate: string }
    // Expected Response: { success: boolean, message: string }

    // MOCK: Show confirmation modal
    setConfirmAction({
      type: 'discontinueService',
      service,
      onConfirm: () => {
        console.log('Service discontinued:', service.name);
        setConfirmAction(null);
      },
    });
  };

  // Banks List
  if (currentLevel === 'banks') {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Management"
          description="Manage all services across onboarded banks"
        />

        <CardGrid columns={3}>
          {BANKS_HIERARCHY.map((bank) => (
            <CategoryCard
              key={bank.id}
              title={bank.name}
              description={`${bank.code} • ${bank.categories.length} categories`}
              icon={bank.logo}
              metadata={[
                { label: 'Total Users', value: bank.totalUsers.toLocaleString() },
                { label: 'Services', value: bank.totalServices },
                { label: 'Status', value: bank.status.charAt(0).toUpperCase() + bank.status.slice(1) },
              ]}
              onSelect={() => selectBank(bank)}
            />
          ))}
        </CardGrid>
      </div>
    );
  }

  // Categories List
  if (currentLevel === 'categories' && selectedBank) {
    return (
      <div className="space-y-6">
        <BackButton onClick={goBack} label="Back to Banks" />
        <PageHeader
          title={`${selectedBank.name} - Categories`}
          description="Select a category to manage services"
        />

        <CardGrid columns={3}>
          {selectedBank.categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.name}
              description={category.description}
              icon={category.icon}
              metadata={[
                {
                  label: 'Sub-Categories',
                  value: category.subCategories.length,
                },
                {
                  label: 'Services',
                  value: category.subCategories.reduce(
                    (sum, sc) => sum + sc.services.length,
                    0
                  ),
                },
              ]}
              onSelect={() => selectCategory(category)}
            />
          ))}
        </CardGrid>
      </div>
    );
  }

  // Sub-Categories List
  if (currentLevel === 'subcategories' && selectedCategory) {
    return (
      <div className="space-y-6">
        <BackButton
          onClick={goBack}
          label={`Back to ${selectedBank.name}`}
        />
        <PageHeader
          title={`${selectedCategory.name} - Sub-Categories`}
          description="Select a sub-category to manage services"
        />

        <CardGrid columns={3}>
          {selectedCategory.subCategories.map((subCategory) => (
            <CategoryCard
              key={subCategory.id}
              title={subCategory.name}
              description={subCategory.description}
              metadata={[
                {
                  label: 'Services',
                  value: subCategory.services.length,
                },
                {
                  label: 'Users',
                  value: subCategory.services
                    .reduce((sum, s) => sum + s.users, 0)
                    .toLocaleString(),
                },
              ]}
              onSelect={() => selectSubCategory(subCategory)}
            />
          ))}
        </CardGrid>
      </div>
    );
  }

  // Services List
  if (currentLevel === 'services' && selectedSubCategory) {
    return (
      <div className="space-y-6">
        <BackButton
          onClick={goBack}
          label={`Back to ${selectedCategory.name}`}
        />
        <PageHeader
          title={`${selectedSubCategory.name} - Services`}
          description={`Manage all services for ${selectedSubCategory.name} at ${selectedBank.name}`}
        />

        <CardGrid columns={2}>
          {selectedSubCategory.services.map((service) => (
            <SectionCard key={service.id}>
              <div className="space-y-4">
                {/* Service Header */}
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    {service.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className={`
                        inline-block px-3 py-1 rounded-full text-xs font-semibold
                        ${
                          service.status === 'active'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-red-100 text-red-700'
                        }
                      `}
                    >
                      {service.status.charAt(0).toUpperCase() +
                        service.status.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Service Details Grid */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">Users</p>
                    <p className="text-base font-black text-slate-900">
                      {service.users.toLocaleString()}
                    </p>
                  </div>

                  {service.interestRate && (
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">
                        Interest Rate
                      </p>
                      <p className="text-base font-black text-slate-900">
                        {service.interestRate}
                      </p>
                    </div>
                  )}

                  {service.maxAmount && (
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">
                        Max Amount
                      </p>
                      <p className="text-base font-black text-slate-900">
                        {service.maxAmount}
                      </p>
                    </div>
                  )}

                  {service.maxLimit && (
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">
                        Max Limit
                      </p>
                      <p className="text-base font-black text-slate-900">
                        {service.maxLimit}
                      </p>
                    </div>
                  )}

                  {service.minCibil && (
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">
                        Min CIBIL
                      </p>
                      <p className="text-base font-black text-slate-900">
                        {service.minCibil}
                      </p>
                    </div>
                  )}

                  {service.minIncome && (
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">
                        Min Income
                      </p>
                      <p className="text-base font-black text-slate-900">
                        {service.minIncome}
                      </p>
                    </div>
                  )}

                  {service.minInvestment && (
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">
                        Min Investment
                      </p>
                      <p className="text-base font-black text-slate-900">
                        {service.minInvestment}
                      </p>
                    </div>
                  )}
                </div>

                {/* Onboarding Date */}
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold">
                    Onboarding Date
                  </p>
                  <p className="text-sm text-slate-900">
                    {new Date(service.onboardingDate).toLocaleDateString()}
                  </p>
                </div>

                {/* Admin Actions */}
                <div className="flex gap-2 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => handleDiscontinueService(service)}
                    className="flex-1 px-4 py-2 bg-red-50 text-red-600 font-semibold rounded-[12px] hover:bg-red-100 transition text-sm"
                  >
                    Discontinue
                  </button>
                  <button
                    className="flex-1 px-4 py-2 bg-indigo-50 text-indigo-600 font-semibold rounded-[12px] hover:bg-indigo-100 transition text-sm"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </SectionCard>
          ))}
        </CardGrid>
      </div>
    );
  }

  return null;
};

export default Management;
